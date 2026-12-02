# CoreBlow Sovereign Agent-OS Windows PowerShell Installer
# https://coreblow.com
[CmdletBinding()]
param(
  [string]$Channel = "stable",
  [string]$StateDir = "",
  [switch]$FromSource,
  [string]$Dir = "",
  [string]$Branch = "main",
  [string]$Commit = "",
  [switch]$Manifest,
  [string]$Stage = "",
  [switch]$Json,
  [switch]$DryRun,
  [switch]$NoOnboard,
  [switch]$SkipBuild,
  [switch]$SkipShellPath,
  [switch]$SkipNodeBootstrap,
  [switch]$IncludeDesktop,
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$RemainingArgs
)

$ErrorActionPreference = "Stop"

$CoreBlowVersion = if ($env:COREBLOW_VERSION) { $env:COREBLOW_VERSION } else { "2.6.0" }
$RepoUrl = if ($env:COREBLOW_REPO_URL) { $env:COREBLOW_REPO_URL } else { "https://github.com/coreblow/coreblow.git" }
$NodeDistUrl = if ($env:COREBLOW_NODE_DIST_URL) { $env:COREBLOW_NODE_DIST_URL } else { "https://nodejs.org/dist/latest-v22.x" }

if ($env:COREBLOW_CHANNEL -and -not $PSBoundParameters.ContainsKey("Channel")) {
  $Channel = $env:COREBLOW_CHANNEL
}
if ($env:COREBLOW_STATE_DIR -and -not $PSBoundParameters.ContainsKey("StateDir")) {
  $StateDir = $env:COREBLOW_STATE_DIR
}
if ($env:COREBLOW_INSTALL_DIR -and -not $PSBoundParameters.ContainsKey("Dir")) {
  $Dir = $env:COREBLOW_INSTALL_DIR
}
if ($env:COREBLOW_BRANCH -and -not $PSBoundParameters.ContainsKey("Branch")) {
  $Branch = $env:COREBLOW_BRANCH
}
if ($env:COREBLOW_COMMIT -and -not $PSBoundParameters.ContainsKey("Commit")) {
  $Commit = $env:COREBLOW_COMMIT
}

$BranchExplicit = $PSBoundParameters.ContainsKey("Branch")
$DirExplicit = $PSBoundParameters.ContainsKey("Dir") -or [bool]$env:COREBLOW_INSTALL_DIR
$SkipOnboard = $NoOnboard -or ($env:COREBLOW_NO_ONBOARD -eq "1") -or ($env:COREBLOW_NON_INTERACTIVE -eq "1") -or ($env:CI -eq "true")
$SkipNodeProvision = $SkipNodeBootstrap -or ($env:COREBLOW_SKIP_NODE_BOOTSTRAP -eq "1")

# Parse CLI-style remaining arguments for cross-surface consistency
if ($RemainingArgs) {
  for ($i = 0; $i -lt $RemainingArgs.Count; $i++) {
    $arg = $RemainingArgs[$i]
    switch -Wildcard ($arg) {
      "--no-onboard" { $SkipOnboard = $true; break }
      "--non-interactive" { $SkipOnboard = $true; break }
      "--skip-onboard" { $SkipOnboard = $true; break }
      "--dry-run" { $DryRun = $true; break }
      "--json" { $Json = $true; break }
      "--manifest" { $Manifest = $true; break }
      "--from-source" { $FromSource = $true; break }
      "--skip-build" { $SkipBuild = $true; break }
      "--skip-shell-rc" { $SkipShellPath = $true; break }
      "--skip-node-bootstrap" { $SkipNodeProvision = $true; break }
      "--include-desktop" { $IncludeDesktop = $true; break }
      "--channel=*" { $Channel = $arg.Split("=", 2)[1]; break }
      "--channel" { if ($i + 1 -lt $RemainingArgs.Count) { $Channel = $RemainingArgs[++$i] }; break }
      "--state-dir=*" { $StateDir = $arg.Split("=", 2)[1]; break }
      "--state-dir" { if ($i + 1 -lt $RemainingArgs.Count) { $StateDir = $RemainingArgs[++$i] }; break }
      "--dir=*" { $Dir = $arg.Split("=", 2)[1]; $DirExplicit = $true; break }
      "--dir" { if ($i + 1 -lt $RemainingArgs.Count) { $Dir = $RemainingArgs[++$i]; $DirExplicit = $true }; break }
      "--branch=*" { $Branch = $arg.Split("=", 2)[1]; $BranchExplicit = $true; break }
      "--branch" { if ($i + 1 -lt $RemainingArgs.Count) { $Branch = $RemainingArgs[++$i]; $BranchExplicit = $true }; break }
      "--commit=*" { $Commit = $arg.Split("=", 2)[1]; break }
      "--commit" { if ($i + 1 -lt $RemainingArgs.Count) { $Commit = $RemainingArgs[++$i] }; break }
      "--stage=*" { $Stage = $arg.Split("=", 2)[1]; break }
      "--stage" { if ($i + 1 -lt $RemainingArgs.Count) { $Stage = $RemainingArgs[++$i] }; break }
      default { throw "Unknown option: $arg" }
    }
  }
}

$StagesOrdered = @("preflight", "runtime", "acquire", "install", "shell-setup", "finalize")

function Emit-StageEvent {
  param(
    [string]$StageName,
    [string]$Status,
    [string]$Detail
  )
  if ($Json) {
    $obj = [ordered]@{
      type   = "stage"
      stage  = $StageName
      status = $Status
      detail = $Detail
    }
    Write-Output ($obj | ConvertTo-Json -Compress)
  } else {
    switch ($Status) {
      "start"   { Write-Host "==> [$StageName] $Detail" }
      "ok"      { Write-Host "[ok] [$StageName] $Detail" -ForegroundColor Green }
      "skip"    { Write-Host "[skip] [$StageName] $Detail" -ForegroundColor DarkGray }
      "dry-run" { Write-Host "[dry-run] [$StageName] $Detail" -ForegroundColor Yellow }
      "warn"    { Write-Warning "[$StageName] $Detail" }
    }
  }
}

function Exit-WithStageError {
  param(
    [string]$StageName,
    [string]$Message
  )
  if ($Json) {
    $obj = [ordered]@{
      type  = "error"
      stage = $StageName
      ok    = $false
      error = $Message
    }
    Write-Output ($obj | ConvertTo-Json -Compress)
  } else {
    Write-Error "[$StageName] $Message"
  }
  exit 1
}

if ($Manifest) {
  $manifestObj = [ordered]@{
    name           = "coreblow-windows-installer"
    version        = $CoreBlowVersion
    defaultChannel = "stable"
    channels       = @("stable", "beta", "next", "dev", "main")
    stages         = @(
      @{ order = 1; id = "preflight"; description = "Verify OS, dependencies, and target path safety guards" },
      @{ order = 2; id = "runtime"; description = "Verify Node.js >= 22.12.0 or provision Node.js 22 LTS with SHA-256 verification" },
      @{ order = 3; id = "acquire"; description = "Resolve npm dist-tag or clone/update git source checkout" },
      @{ order = 4; id = "install"; description = "Install CoreBlow CLI globally or build and link source checkout" },
      @{ order = 5; id = "shell-setup"; description = "Idempotently persist CoreBlow paths in User PATH" },
      @{ order = 6; id = "finalize"; description = "Write completion stamp, install receipt, and launch onboarding" }
    )
  }
  Write-Output ($manifestObj | ConvertTo-Json -Depth 4)
  exit 0
}

if ($Stage -and ($StagesOrdered -notcontains $Stage)) {
  Exit-WithStageError "preflight" "Invalid stage '$Stage'. Expected one of: $($StagesOrdered -join ', ')"
}

$NpmSpec = ""
switch ($Channel) {
  "stable" { $NpmSpec = "coreblow@$CoreBlowVersion" }
  "beta"   { $NpmSpec = "coreblow@beta" }
  "next"   { $NpmSpec = "coreblow@next" }
  { $_ -eq "dev" -or $_ -eq "main" } {
    $FromSource = $true
    if (-not $BranchExplicit) { $Branch = "main" }
  }
  default {
    Exit-WithStageError "preflight" "Invalid channel '$Channel'. Expected stable, beta, next, dev, or main."
  }
}

if (-not $StateDir) {
  $StateDir = Join-Path $env:USERPROFILE ".coreblow"
}
$StateDir = $StateDir.TrimEnd("\", "/")
if (-not $Dir) {
  $Dir = Join-Path $StateDir "src"
}
$RuntimeRoot = Join-Path $StateDir "runtime"
$NodeTarget = Join-Path $RuntimeRoot "node"
$ReceiptPath = Join-Path $StateDir "install-receipt.json"
$StampPath = Join-Path $StateDir ".coreblow-bootstrap-complete"

function Test-UnsafeTargetDir {
  param([string]$TargetPath)
  if (-not $TargetPath -or -not $TargetPath.Trim()) { return $true }
  try {
    $resolved = [System.IO.Path]::GetFullPath($TargetPath.Trim()).TrimEnd("\", "/")
  } catch {
    return $true
  }
  $root = [System.IO.Path]::GetPathRoot($resolved).TrimEnd("\", "/")
  if ($resolved -eq $root) { return $true }
  $homeResolved = if ($env:USERPROFILE) { [System.IO.Path]::GetFullPath($env:USERPROFILE).TrimEnd("\", "/") } else { "" }
  if ($homeResolved -and ($resolved.ToLowerInvariant() -eq $homeResolved.ToLowerInvariant())) { return $true }
  $unsafeSuffixes = @("\users", "\windows", "\program files", "\program files (x86)", "\programdata")
  $lower = $resolved.ToLowerInvariant()
  foreach ($suffix in $unsafeSuffixes) {
    if ($lower.EndsWith($suffix) -and ($lower.Length -eq ($root.Length + $suffix.Length))) {
      return $true
    }
  }
  return $false
}

$InstallMode = if ($FromSource -or $DirExplicit) { "git-source" } else { "npm" }
$ResolvedTarget = if ($InstallMode -eq "npm") { $NpmSpec } else { $Dir }
$DetectedNodeVersion = ""
$ResolvedBinPath = ""
$UserPathAdditions = New-Object System.Collections.Generic.List[string]

if (-not $Json) {
  Write-Host @"
   ______               ____  __
  / ____/___  ________ / __ )/ /___ _      __
 / /   / __ \/ ___/ _ \ __  / / __ \ | /| / /
/ /___/ /_/ / /  /  __/ /_/ / / /_/ / |/ |/ /
\____/\____/_/   \___/_____/_/\____/|__/|__/
   Sovereign Autonomous Agent-OS - v$CoreBlowVersion
"@ -ForegroundColor Cyan
  Write-Host ""
}

function Get-NodeSemver {
  $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
  if (-not $nodeCmd) { return $null }
  try {
    $raw = (& node -v 2>$null).Trim().TrimStart("v")
    $parts = $raw.Split(".")
    if ($parts.Length -ge 2) {
      return @{
        Raw   = $raw
        Major = [int]$parts[0]
        Minor = [int]$parts[1]
      }
    }
  } catch {
    return $null
  }
  return $null
}

function Test-NodeCompatible($ver) {
  if (-not $ver) { return $false }
  if ($ver.Major -gt 22) { return $true }
  if ($ver.Major -eq 22 -and $ver.Minor -ge 12) { return $true }
  return $false
}

function Refresh-ProcessPath {
  $machinePath = [Environment]::GetEnvironmentVariable("Path", "Machine")
  $userPath = [Environment]::GetEnvironmentVariable("Path", "User")
  $defaultNode = Join-Path $env:ProgramFiles "nodejs"
  $combined = @($machinePath, $userPath, $defaultNode) | Where-Object { $_ }
  $env:Path = ($combined -join ";")
}

function Install-PortableNode22 {
  $arch = if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "arm64" } else { "x64" }
  $shasumsUrl = "$NodeDistUrl/SHASUMS256.txt"
  $shasums = (Invoke-WebRequest -Uri $shasumsUrl -UseBasicParsing).Content
  $lineRegex = "([0-9a-fA-F]{64})\s+(node-v22\.\d+\.\d+-win-$arch\.zip)"
  $match = [regex]::Match($shasums, $lineRegex)
  if (-not $match.Success) {
    throw "Could not resolve Node.js v22 LTS Windows ($arch) zip and SHA-256 from SHASUMS256.txt."
  }

  $expectedSha = $match.Groups[1].Value.ToLowerInvariant()
  $zipName = $match.Groups[2].Value
  $zipUrl = "$NodeDistUrl/$zipName"
  $zipPath = Join-Path $RuntimeRoot $zipName
  $extractDir = Join-Path $RuntimeRoot ([System.IO.Path]::GetFileNameWithoutExtension($zipName))

  if ($DryRun) {
    Emit-StageEvent "runtime" "dry-run" "Would download & verify $zipName (sha256:$expectedSha) into $NodeTarget"
    return
  }

  New-Item -ItemType Directory -Force -Path $RuntimeRoot | Out-Null
  Invoke-WebRequest -Uri $zipUrl -OutFile $zipPath -UseBasicParsing

  $actualSha = (Get-FileHash -Path $zipPath -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($actualSha -ne $expectedSha) {
    Remove-Item -Force $zipPath -ErrorAction SilentlyContinue
    throw "SHA-256 mismatch for $zipName (expected $expectedSha, got $actualSha)."
  }

  if (Test-Path $extractDir) { Remove-Item -Recurse -Force $extractDir }
  Expand-Archive -Path $zipPath -DestinationPath $RuntimeRoot -Force
  Remove-Item -Force $zipPath -ErrorAction SilentlyContinue

  if (Test-Path $NodeTarget) { Remove-Item -Recurse -Force $NodeTarget }
  Move-Item -Path $extractDir -Destination $NodeTarget
  $env:Path = "$NodeTarget;$env:Path"
  if (-not $UserPathAdditions.Contains($NodeTarget)) {
    $UserPathAdditions.Add($NodeTarget) | Out-Null
  }
}

function Invoke-StagePreflight {
  Emit-StageEvent "preflight" "start" "Validating Windows paths and prerequisites"
  if (Test-UnsafeTargetDir $StateDir) {
    Exit-WithStageError "preflight" "Refusing unsafe state directory: $StateDir"
  }
  if (($InstallMode -ne "npm") -and (Test-UnsafeTargetDir $Dir)) {
    Exit-WithStageError "preflight" "Refusing unsafe install directory: $Dir"
  }
  Remove-Item Env:GIT_DIR -ErrorAction SilentlyContinue
  Remove-Item Env:GIT_WORK_TREE -ErrorAction SilentlyContinue
  if (($InstallMode -eq "git-source") -and (-not (Get-Command git -ErrorAction SilentlyContinue))) {
    Exit-WithStageError "preflight" "git is required for source checkout installs."
  }
  Emit-StageEvent "preflight" "ok" "mode=$InstallMode, channel=$Channel"
}

function Invoke-StageRuntime {
  Emit-StageEvent "runtime" "start" "Checking Node.js >= 22.12.0"
  if (Test-Path (Join-Path $NodeTarget "node.exe")) {
    if ($env:Path -notlike "*$NodeTarget*") {
      $env:Path = "$NodeTarget;$env:Path"
    }
  }
  $nodeVer = Get-NodeSemver
  if (-not (Test-NodeCompatible $nodeVer)) {
    if ($SkipNodeProvision) {
      Exit-WithStageError "runtime" "Node.js >= 22.12.0 is required and --skip-node-bootstrap is active."
    }
    if ($DryRun) {
      Install-PortableNode22
      return
    }
    $bootstrapped = $false
    $wingetCmd = Get-Command winget -ErrorAction SilentlyContinue
    if ($wingetCmd) {
      & winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
      if ($LASTEXITCODE -eq 0) {
        Refresh-ProcessPath
        $nodeVer = Get-NodeSemver
        if (Test-NodeCompatible $nodeVer) { $bootstrapped = $true }
      }
    }
    if (-not $bootstrapped) {
      Install-PortableNode22
      $nodeVer = Get-NodeSemver
      if (Test-NodeCompatible $nodeVer) { $bootstrapped = $true }
    }
    if (-not $bootstrapped) {
      Exit-WithStageError "runtime" "Failed to provision Node.js >= 22.12.0."
    }
  }
  $script:DetectedNodeVersion = $nodeVer.Raw
  Emit-StageEvent "runtime" "ok" "Node.js v$($script:DetectedNodeVersion) ready"
}

function Invoke-StageAcquire {
  Emit-StageEvent "acquire" "start" "Preparing CoreBlow payload ($InstallMode)"
  if ($InstallMode -eq "npm") {
    if ($DryRun) {
      Emit-StageEvent "acquire" "dry-run" "Would resolve npm package $NpmSpec"
      return
    }
    if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
      Exit-WithStageError "acquire" "npm is required but was not found in PATH."
    }
    Emit-StageEvent "acquire" "ok" "Resolved npm target $NpmSpec"
    return
  }

  if ($DryRun) {
    Emit-StageEvent "acquire" "dry-run" "Would clone/update $RepoUrl ($Branch) into $Dir"
    return
  }
  $parentDir = Split-Path -Parent $Dir
  if ($parentDir) { New-Item -ItemType Directory -Force -Path $parentDir | Out-Null }
  if (Test-Path $Dir) {
    $isGit = $false
    try {
      & git -C $Dir rev-parse --is-inside-work-tree 2>$null | Out-Null
      if ($LASTEXITCODE -eq 0) { $isGit = $true }
    } catch { $isGit = $false }
    if ($isGit) {
      $dirty = (& git -C $Dir status --porcelain 2>$null)
      if ($dirty) { & git -C $Dir stash push -u -m "coreblow-installer-autostash" 2>$null | Out-Null }
      & git -C $Dir fetch --depth 1 origin $Branch
      if ($LASTEXITCODE -ne 0) { Exit-WithStageError "acquire" "Failed to fetch $Branch in $Dir." }
      if ($Commit) {
        & git -C $Dir fetch --depth 1 origin $Commit 2>$null | Out-Null
        & git -C $Dir checkout $Commit
      } else {
        & git -C $Dir checkout -B $Branch "origin/$Branch"
      }
      if ($LASTEXITCODE -ne 0) { Exit-WithStageError "acquire" "Failed to update checkout in $Dir." }
    } else {
      $quarantine = "$Dir.broken.$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
      Move-Item -Path $Dir -Destination $quarantine
      & git clone --depth 1 --branch $Branch $RepoUrl $Dir
      if ($LASTEXITCODE -ne 0) { Exit-WithStageError "acquire" "Failed to clone $RepoUrl." }
      if ($Commit) {
        & git -C $Dir fetch --depth 1 origin $Commit 2>$null | Out-Null
        & git -C $Dir checkout $Commit
        if ($LASTEXITCODE -ne 0) { Exit-WithStageError "acquire" "Failed to checkout commit $Commit." }
      }
    }
  } else {
    & git clone --depth 1 --branch $Branch $RepoUrl $Dir
    if ($LASTEXITCODE -ne 0) { Exit-WithStageError "acquire" "Failed to clone $RepoUrl." }
    if ($Commit) {
      & git -C $Dir fetch --depth 1 origin $Commit 2>$null | Out-Null
      & git -C $Dir checkout $Commit
      if ($LASTEXITCODE -ne 0) { Exit-WithStageError "acquire" "Failed to checkout commit $Commit." }
    }
  }
  Emit-StageEvent "acquire" "ok" "Source checkout ready at $Dir"
}

function Invoke-StageInstall {
  Emit-StageEvent "install" "start" "Installing CoreBlow CLI ($InstallMode)"
  if ($InstallMode -eq "npm") {
    if ($DryRun) {
      Emit-StageEvent "install" "dry-run" "Would run npm install -g $NpmSpec"
      return
    }
    & npm install -g $NpmSpec
    if ($LASTEXITCODE -ne 0) {
      Exit-WithStageError "install" "npm install -g $NpmSpec failed with exit code $LASTEXITCODE."
    }
    $cmd = Get-Command coreblow -ErrorAction SilentlyContinue
    if ($cmd) { $script:ResolvedBinPath = $cmd.Source }
    Emit-StageEvent "install" "ok" "Installed $NpmSpec"
    return
  }

  if ($DryRun) {
    Emit-StageEvent "install" "dry-run" "Would install deps and link source checkout in $Dir"
    return
  }
  Push-Location $Dir
  try {
    if (Get-Command pnpm -ErrorAction SilentlyContinue) {
      & pnpm install
      if ($LASTEXITCODE -ne 0) { Exit-WithStageError "install" "pnpm install failed in $Dir." }
      if ((-not $SkipBuild) -and (-not (Test-Path (Join-Path $Dir "dist\entry.js")))) {
        & pnpm build
        if ($LASTEXITCODE -ne 0) { Exit-WithStageError "install" "pnpm build failed in $Dir." }
      }
    } else {
      & npm install
      if ($LASTEXITCODE -ne 0) { Exit-WithStageError "install" "npm install failed in $Dir." }
      if ((-not $SkipBuild) -and (-not (Test-Path (Join-Path $Dir "dist\entry.js")))) {
        & npm run build
        if ($LASTEXITCODE -ne 0) { Exit-WithStageError "install" "npm run build failed in $Dir." }
      }
    }
    & npm link
  } finally {
    Pop-Location
  }
  $cmd = Get-Command coreblow -ErrorAction SilentlyContinue
  if ($cmd) { $script:ResolvedBinPath = $cmd.Source }
  Emit-StageEvent "install" "ok" "Linked source checkout at $Dir"
}

function Invoke-StageShellSetup {
  Emit-StageEvent "shell-setup" "start" "Evaluating User PATH entries"
  if ($SkipShellPath) {
    Emit-StageEvent "shell-setup" "skip" "--skip-shell-rc active"
    return
  }
  if ($UserPathAdditions.Count -eq 0) {
    Emit-StageEvent "shell-setup" "ok" "No User PATH updates needed"
    return
  }
  $currentUserPath = [Environment]::GetEnvironmentVariable("Path", "User")
  $updated = $false
  foreach ($entry in $UserPathAdditions) {
    if (-not $currentUserPath) {
      $currentUserPath = $entry
      $updated = $true
    } elseif ($currentUserPath.Split(";") -notcontains $entry) {
      $currentUserPath = "$entry;$currentUserPath"
      $updated = $true
    }
  }
  if ($updated) {
    if ($DryRun) {
      Emit-StageEvent "shell-setup" "dry-run" "Would add $($UserPathAdditions -join ';') to User PATH"
    } else {
      [Environment]::SetEnvironmentVariable("Path", $currentUserPath, "User")
      Emit-StageEvent "shell-setup" "ok" "Updated User PATH"
    }
  } else {
    Emit-StageEvent "shell-setup" "skip" "User PATH already contains required entries"
  }
}

function Invoke-StageFinalize {
  Emit-StageEvent "finalize" "start" "Recording bootstrap stamp and install receipt"
  $timestamp = [DateTimeOffset]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ")
  $cliVer = $CoreBlowVersion
  if (-not $DryRun) {
    $cmd = Get-Command coreblow -ErrorAction SilentlyContinue
    if ($cmd) {
      if (-not $script:ResolvedBinPath) { $script:ResolvedBinPath = $cmd.Source }
      try { $cliVer = (& coreblow --version 2>$null | Select-Object -First 1) } catch {}
    }
  }

  $receiptObj = [ordered]@{
    version     = $CoreBlowVersion
    cliVersion  = $cliVer
    channel     = $Channel
    mode        = $InstallMode
    npmSpec     = $NpmSpec
    branch      = $Branch
    commit      = $Commit
    stateDir    = $StateDir
    installDir  = $ResolvedTarget
    binPath     = $script:ResolvedBinPath
    nodeVersion = $script:DetectedNodeVersion
    installedAt = $timestamp
  }

  if ($DryRun) {
    Emit-StageEvent "finalize" "dry-run" "Would write $StampPath and $ReceiptPath"
  } else {
    New-Item -ItemType Directory -Force -Path $StateDir | Out-Null
    Set-Content -Path $StampPath -Value "version=$CoreBlowVersion`nchannel=$Channel`ncompletedAt=$timestamp" -Encoding UTF8
    Set-Content -Path $ReceiptPath -Value ($receiptObj | ConvertTo-Json -Depth 3) -Encoding UTF8
    Emit-StageEvent "finalize" "ok" "Wrote install receipt to $ReceiptPath"
  }

  if (-not $Json) {
    Write-Host ""
    Write-Host "==> CoreBlow v$CoreBlowVersion successfully installed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "==> Windows Desktop Installer:"
    Write-Host "  https://github.com/coreblow/coreblow/releases/download/v$CoreBlowVersion/CoreBlow-$CoreBlowVersion-win-x64.exe" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Documentation: https://docs.coreblow.com"
    Write-Host "CoreHub Store: https://coreblow.com/corehub"
  }

  $isInteractive = $false
  try {
    $isInteractive = [Environment]::UserInteractive -and (-not [Console]::IsInputRedirected) -and (-not [Console]::IsOutputRedirected) -and ($Host.Name -ne "ServerRemoteHost")
  } catch {
    $isInteractive = $false
  }

  $coreblowCmd = Get-Command coreblow -ErrorAction SilentlyContinue
  if ((-not $DryRun) -and (-not $Json) -and $isInteractive -and (-not $SkipOnboard) -and $coreblowCmd) {
    Write-Host ""
    Write-Host "==> Launching interactive CoreBlow onboarding..." -ForegroundColor Cyan
    & coreblow onboard --install-daemon
  } elseif (-not $Json) {
    Write-Host ""
    Write-Host "To initialize your sovereign agent workspace and background daemon, run:"
    Write-Host "  coreblow onboard --install-daemon" -ForegroundColor Cyan
  }
}

# Always enforce path safety guards regardless of -Stage
if (Test-UnsafeTargetDir $StateDir) {
  Exit-WithStageError "preflight" "Refusing unsafe state directory: $StateDir"
}
if (($InstallMode -ne "npm") -and (Test-UnsafeTargetDir $Dir)) {
  Exit-WithStageError "preflight" "Refusing unsafe install directory: $Dir"
}

function Invoke-StageByName([string]$name) {
  switch ($name) {
    "preflight"   { Invoke-StagePreflight }
    "runtime"     { Invoke-StageRuntime }
    "acquire"     { Invoke-StageAcquire }
    "install"     { Invoke-StageInstall }
    "shell-setup" { Invoke-StageShellSetup }
    "finalize"    { Invoke-StageFinalize }
  }
}

if ($Stage) {
  Invoke-StageByName $Stage
} else {
  foreach ($s in $StagesOrdered) {
    Invoke-StageByName $s
  }
}

if ($Json) {
  $resObj = [ordered]@{
    type        = "result"
    ok          = $true
    version     = $CoreBlowVersion
    channel     = $Channel
    mode        = $InstallMode
    stateDir    = $StateDir
    installDir  = $ResolvedTarget
    binPath     = $script:ResolvedBinPath
    receiptPath = $ReceiptPath
    dryRun      = [bool]$DryRun
  }
  Write-Output ($resObj | ConvertTo-Json -Compress)
}
