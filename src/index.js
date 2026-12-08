import { COREHUB_CATALOG } from "./corehub-catalog.generated.js";
import { INSTALL_CLI_SH, INSTALL_PS1, INSTALL_SH } from "./installers.generated.js";

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CoreBlow — The Sovereign Autonomous Agent-OS</title>
  <meta name="description" content="CoreBlow v2.6.0 Sovereign Agent-OS. 12-Service Microkernel Runtime, Cory 4-Layer Memory & Wiki, Closed-Loop EvoLoop Skill Synthesis, Multi-Agent War Rooms, and Native macOS Studio." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }

    :root {
      --bg: #ffffff;
      --surface: #f8f9fa;
      --surface-alt: #f1f3f4;
      --surface-blue: #e8f0fe;
      --surface-green: #e6f4ea;
      --surface-yellow: #fef7e0;
      --ink: #202124;
      --ink-muted: #5f6368;
      --ink-subtle: #3c4043;
      --line: #dadce0;
      --line-soft: rgba(32, 33, 36, 0.08);
      --blue: #1a73e8;
      --blue-hover: #1557b0;
      --blue-ink: #1967d2;
      --green-pill: #ceead6;
      --green-ink: #137333;
      --blue-pill: #d2e3fc;
      --yellow-pill: #feefc3;
      --yellow-ink: #b06000;
      --radius-card: 24px;
      --radius-pill: 999px;
      --shadow-sm: 0 1px 2px rgba(60, 64, 67, 0.12), 0 2px 6px rgba(60, 64, 67, 0.08);
      --shadow-lg: 0 4px 12px rgba(60, 64, 67, 0.08), 0 20px 48px rgba(60, 64, 67, 0.12);
      --font-display: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
      --scrollbar-thumb: #bdc1c6;
      --scrollbar-track: #f1f3f4;
    }

    html {
      scroll-behavior: smooth;
      background: var(--bg);
      color: var(--ink);
      max-inline-size: 100%;
      overflow-x: clip;
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
    }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      font-size: 16px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      max-inline-size: 100%;
      overflow-x: clip;
    }

    a { color: inherit; text-decoration: none; }
    button { font: inherit; }

    :focus-visible {
      outline: 2px solid var(--blue);
      outline-offset: 2px;
    }

    .container {
      width: min(1160px, calc(100% - 32px));
      margin-inline: auto;
    }

    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* Clean Top Navigation (Chrome-inspired + Modern Web Guidance navbar pattern) */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 90;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--line-soft);
    }

    .header-inner {
      width: min(1240px, calc(100% - 32px));
      min-block-size: 64px;
      margin-inline: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .header-inner > * {
      flex-shrink: 0;
      white-space: nowrap;
    }

    .site-header.is-measuring * {
      transition: none !important;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 20px;
      letter-spacing: -0.02em;
      color: var(--ink);
    }

    .brand-mark {
      inline-size: 32px;
      block-size: 32px;
      display: grid;
      place-items: center;
    }

    .brand-tag {
      font-size: 12px;
      font-weight: 600;
      color: var(--ink-muted);
      background: var(--surface-alt);
      padding: 2px 8px;
      border-radius: var(--radius-pill);
    }

    .site-nav {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-inline-start: auto;
    }

    .site-header.is-wide .site-nav {
      margin-inline-start: 0;
    }

    .menu-button {
      anchor-name: --menu-button;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-block-size: 38px;
      padding: 0 14px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--line);
      background: var(--bg);
      color: var(--ink);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
    }

    .menu-button:hover {
      background: var(--surface);
    }

    .site-menu {
      list-style: none;
      margin: 0;
      padding: 8px;
      position: fixed;
      inset: auto;
      inset-block-start: 4.5rem;
      inset-block-start: anchor(--menu-button bottom);
      inset-inline-end: 1rem;
      inline-size: min(82dvw, 18rem);
      max-inline-size: calc(100dvw - 2rem);
      block-size: fit-content;
      max-block-size: calc(100dvh - 6rem);
      margin-block-start: 0.5rem;
      overflow: auto;
      border-radius: 16px;
      border: 1px solid var(--line);
      background: var(--bg);
      box-shadow: var(--shadow-lg);
    }

    .site-menu a {
      display: flex;
      align-items: center;
      min-block-size: 40px;
      padding: 0 14px;
      border-radius: 10px;
      color: var(--ink-subtle);
      font-size: 14px;
      font-weight: 500;
      transition: background-color 0.15s, color 0.15s;
    }

    .site-menu a:hover {
      background: var(--surface-alt);
      color: var(--ink);
    }

    .site-menu a[aria-current="page"] {
      color: var(--blue-ink);
      background: var(--surface-blue);
      font-weight: 600;
    }

    .site-header.is-wide .menu-button {
      display: none;
    }

    .site-header.is-wide .site-menu {
      position: static;
      display: flex;
      align-items: center;
      gap: 4px;
      inline-size: auto;
      max-inline-size: none;
      block-size: auto;
      max-block-size: none;
      overflow: visible;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
    }

    .site-header.is-wide .site-menu::backdrop {
      display: none;
    }

    .site-header.is-wide .site-menu a {
      border-radius: var(--radius-pill);
      padding: 0 14px;
    }

    .header-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-block-size: 38px;
      padding: 0 18px;
      border-radius: var(--radius-pill);
      background: var(--blue);
      color: #ffffff;
      font-size: 14px;
      font-weight: 600;
      transition: background-color 0.15s;
    }

    .header-cta:hover {
      background: var(--blue-hover);
    }

    @supports not selector(:popover-open) {
      [popover]:not(.is-popover-open) {
        display: none;
      }
    }

    /* Hero Section */
    .hero {
      padding: 72px 0 40px;
      text-align: center;
    }

    section[id] {
      scroll-margin-top: 136px;
    }

    .hero-title {
      margin: 0 auto;
      max-inline-size: 820px;
      font-family: var(--font-display);
      font-size: clamp(2.25rem, 6vw, 4.5rem);
      font-weight: 700;
      line-height: 1.1;
      letter-spacing: -0.03em;
      color: var(--ink);
    }

    .hero-pill-wrap {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      vertical-align: middle;
      flex-wrap: wrap;
      justify-content: center;
    }

    .hero-word-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 20px 6px;
      border-radius: var(--radius-pill);
      background: var(--green-pill);
      color: var(--green-ink);
      transition: background-color 0.35s ease, color 0.35s ease;
    }

    .hero-word-pill[data-tone="fast"] {
      background: var(--blue-pill);
      color: var(--blue-ink);
    }

    .hero-word-pill[data-tone="yours"] {
      background: var(--yellow-pill);
      color: var(--yellow-ink);
    }

    .hero-pause-btn {
      inline-size: 36px;
      block-size: 36px;
      border-radius: 50%;
      border: 1px solid var(--line);
      background: var(--bg);
      color: var(--ink-muted);
      display: inline-grid;
      place-items: center;
      cursor: pointer;
      vertical-align: middle;
      transition: background-color 0.15s, color 0.15s;
    }

    .hero-pause-btn:hover {
      background: var(--surface-alt);
      color: var(--ink);
    }

    .hero-subtitle {
      margin: 22px auto 32px;
      max-inline-size: 620px;
      font-size: clamp(1.02rem, 1.8vw, 1.22rem);
      color: var(--ink-muted);
      line-height: 1.55;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .btn-primary-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-block-size: 48px;
      padding: 0 28px;
      border-radius: var(--radius-pill);
      background: var(--blue);
      color: #ffffff;
      font-size: 16px;
      font-weight: 600;
      border: 0;
      cursor: pointer;
      transition: background-color 0.15s, box-shadow 0.15s;
    }

    .btn-primary-pill:hover {
      background: var(--blue-hover);
      box-shadow: 0 2px 8px rgba(26, 115, 232, 0.35);
    }

    .btn-secondary-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-block-size: 48px;
      padding: 0 24px;
      border-radius: var(--radius-pill);
      background: var(--bg);
      color: var(--blue);
      border: 1px solid var(--line);
      font-size: 16px;
      font-weight: 600;
      transition: background-color 0.15s, border-color 0.15s;
    }

    .btn-secondary-pill:hover {
      background: var(--surface-blue);
      border-color: var(--blue-pill);
    }

    .hero-meta {
      margin-top: 16px;
      font-size: 13px;
      color: var(--ink-muted);
    }

    .hero-meta a {
      color: var(--blue-ink);
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    /* Sticky Floating Sub-Nav Pill (Chrome-style section indicator) */
    .subnav-sticky {
      position: sticky;
      top: 76px;
      z-index: 80;
      display: flex;
      justify-content: center;
      margin: 24px auto 8px;
      padding-inline: 12px;
      pointer-events: none;
    }

    .subnav-pill {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
      max-inline-size: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .subnav-pill::-webkit-scrollbar { display: none; }

    .subnav-link {
      display: inline-flex;
      align-items: center;
      min-block-size: 34px;
      padding: 0 14px;
      border-radius: var(--radius-pill);
      font-size: 14px;
      font-weight: 500;
      color: var(--ink-muted);
      white-space: nowrap;
      transition: background-color 0.15s, color 0.15s;
    }

    .subnav-link:hover {
      color: var(--ink);
      background: var(--surface-alt);
    }

    .subnav-link[aria-current="true"] {
      background: var(--surface-alt);
      color: var(--ink);
      font-weight: 600;
    }

    .subnav-cta {
      display: inline-flex;
      align-items: center;
      min-block-size: 34px;
      padding: 0 16px;
      margin-inline-start: 4px;
      border-radius: var(--radius-pill);
      background: var(--blue);
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }

    .subnav-cta:hover {
      background: var(--blue-hover);
    }

    /* Authentic CoreBlow Desktop Preview Frame (apps/desktop light tokens) */
    .studio-showcase {
      padding: 20px 0 88px;
    }

    .dt-window {
      border-radius: 18px;
      border: 1px solid #e5e7eb;
      background: #ffffff;
      box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06), 0 22px 52px rgba(15, 23, 42, 0.11);
      overflow: hidden;
      display: flex;
      min-block-size: 520px;
      color: #0f172a;
      text-align: left;
    }

    .dt-sidebar {
      inline-size: 244px;
      flex-shrink: 0;
      background: #f7f8fa;
      border-right: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
      padding: 0 10px 10px;
    }

    .dt-sidebar-head {
      block-size: 44px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 4px;
      flex-shrink: 0;
    }

    .dt-sidebar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .traffic-lights {
      display: flex;
      gap: 6px;
      align-items: center;
    }

    .tl { inline-size: 11px; block-size: 11px; border-radius: 50%; }
    .tl-red { background: #ff5f56; }
    .tl-yellow { background: #ffbd2e; }
    .tl-green { background: #27c93f; }

    .dt-wordmark {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: #0f172a;
    }

    .dt-icon-btn {
      inline-size: 26px;
      block-size: 26px;
      border-radius: 6px;
      border: 0;
      background: transparent;
      color: #475569;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .dt-icon-btn:hover { background: #e2e8f0; color: #0f172a; }
    .dt-icon-btn.is-active { background: rgba(45, 212, 191, 0.14); color: #0d9488; }

    .dt-mode-switch {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
      background: #f1f5f9;
      padding: 3px;
      border-radius: 8px;
      margin: 4px 0 10px;
    }

    .dt-mode-btn {
      border: 0;
      border-radius: 6px;
      padding: 5px 0;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.05em;
      background: transparent;
      color: #64748b;
      cursor: pointer;
    }

    .dt-mode-btn[aria-selected="true"] {
      background: #ffffff;
      color: #0d9488;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
    }

    .dt-nav-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      border-radius: 6px;
      font-size: 12.5px;
      color: #475569;
      font-weight: 500;
    }

    .dt-nav-item-left {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .dt-kbd {
      font-family: var(--font-mono);
      font-size: 10px;
      color: #94a3b8;
    }

    .dt-search {
      margin: 8px 0;
      block-size: 30px;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 5px;
      padding: 0 10px;
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 12px;
      color: #94a3b8;
    }

    .dt-thread-list {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }

    .dt-thread {
      padding: 7px 10px;
      border-radius: 6px;
      font-size: 12.5px;
      color: #475569;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      border: 1px solid transparent;
    }

    .dt-thread.is-active {
      background: #f1f5f9;
      border-color: #d1d5db;
      color: #0f172a;
      font-weight: 600;
    }

    .dt-sidebar-foot {
      padding-top: 8px;
      border-top: 1px solid #e5e7eb;
    }

    .dt-main-col {
      flex: 1;
      min-inline-size: 0;
      display: flex;
      flex-direction: column;
      background: #ffffff;
    }

    .dt-topbar {
      block-size: 44px;
      padding: 0 14px;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }

    .dt-canvas {
      flex: 1;
      padding: 28px 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .dt-hero-stack {
      inline-size: 100%;
      max-inline-size: 580px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .dt-brand-title {
      margin: 12px 0 4px;
      font-size: 32px;
      font-weight: 800;
      letter-spacing: 0.08em;
      line-height: 1.08;
      text-transform: uppercase;
      color: #0f172a;
    }

    .dt-brand-sub {
      margin: 0;
      font-size: 13px;
      color: #94a3b8;
    }

    .dt-composer-wrap {
      inline-size: 100%;
      margin-top: 24px;
    }

    .dt-workspace-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 6px 8px;
      font-size: 12px;
      color: #475569;
    }

    .dt-workspace-bar strong { color: #0f172a; font-weight: 600; }
    .dt-workspace-bar span.branch { color: #94a3b8; font-size: 11px; }

    .dt-composer {
      background: #ffffff;
      border: 1px solid #d1d5db;
      border-radius: 14px;
      box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.06);
      padding: 14px 16px 12px;
    }

    .dt-composer-input {
      min-block-size: 34px;
      font-size: 13px;
      color: #94a3b8;
      margin-bottom: 10px;
    }

    .dt-composer-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }

    .dt-composer-left,
    .dt-composer-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .dt-circle-btn {
      inline-size: 30px;
      block-size: 30px;
      border-radius: 50%;
      background: #f1f5f9;
      border: 1px solid #e5e7eb;
      color: #475569;
      display: grid;
      place-items: center;
    }

    .dt-perm-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 12px;
      color: #475569;
    }

    .dt-model-pill {
      height: 30px;
      border-radius: 999px;
      background: rgba(249, 115, 22, 0.08);
      border: 1px solid rgba(249, 115, 22, 0.28);
      padding: 0 10px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      color: #475569;
    }

    .dt-model-pill strong { color: #0f172a; font-weight: 600; }

    .dt-effort-dot {
      inline-size: 6px;
      block-size: 6px;
      border-radius: 50%;
      background: #f97316;
    }

    .dt-statusbar {
      block-size: 26px;
      background: #f7f8fa;
      border-top: 1px solid #e5e7eb;
      padding: 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      color: #64748b;
      flex-shrink: 0;
      gap: 8px;
    }

    .dt-status-group {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
      overflow: hidden;
    }

    .dt-green-dot {
      inline-size: 6px;
      block-size: 6px;
      border-radius: 50%;
      background: #10b981;
      display: inline-block;
    }

    .dt-estop-chip {
      background: #f1f5f9;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      padding: 1px 6px;
      font-size: 10px;
      font-weight: 600;
      color: #475569;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .dt-router-badge {
      background: rgba(45, 212, 191, 0.14);
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      padding: 1px 6px;
      font-size: 10px;
      font-weight: 600;
      color: #0d9488;
    }

    .dt-inspector {
      inline-size: 296px;
      flex-shrink: 0;
      background: #f7f8fa;
      border-left: 1px solid #e5e7eb;
      display: flex;
      flex-direction: column;
    }

    .dt-inspector[hidden] {
      display: none;
    }

    .dt-inspector-head {
      block-size: 44px;
      padding: 0 12px;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .dt-inspector-title {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
    }

    .dt-inspector-body {
      flex: 1;
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .dt-compass-watermark {
      margin-bottom: 8px;
      opacity: 0.22;
      color: #475569;
    }

    .dt-start-card {
      inline-size: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      background: #ffffff;
      border: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .dt-start-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-inline-size: 0;
    }

    .dt-start-name {
      display: block;
      font-size: 12.5px;
      font-weight: 500;
      color: #0f172a;
    }

    .dt-start-desc {
      display: block;
      font-size: 10.5px;
      color: #94a3b8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .dt-kbd-box {
      font-family: var(--font-mono);
      font-size: 10px;
      padding: 2px 5px;
      border-radius: 4px;
      background: rgba(15, 23, 42, 0.05);
      border: 1px solid #e5e7eb;
      color: #94a3b8;
      flex-shrink: 0;
    }

    @supports not (scrollbar-color: auto) {
      .diff-snippet,
      .install-cmd,
      .preview-code {
        scrollbar-width: auto;
      }
      .diff-snippet::-webkit-scrollbar,
      .install-cmd::-webkit-scrollbar,
      .preview-code::-webkit-scrollbar {
        height: 6px;
      }
      .diff-snippet::-webkit-scrollbar-thumb,
      .install-cmd::-webkit-scrollbar-thumb,
      .preview-code::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb);
        border-radius: 999px;
      }
      .diff-snippet::-webkit-scrollbar-track,
      .install-cmd::-webkit-scrollbar-track,
      .preview-code::-webkit-scrollbar-track {
        background: var(--scrollbar-track);
      }
    }

    /* Section Headings */
    .section-block {
      padding: 72px 0;
    }

    .section-heading {
      text-align: center;
      margin: 0 auto 48px;
      max-inline-size: 740px;
    }

    .section-heading h2 {
      margin: 0;
      font-family: var(--font-display);
      font-size: clamp(1.9rem, 4.2vw, 3.1rem);
      font-weight: 700;
      line-height: 1.16;
      letter-spacing: -0.025em;
      color: var(--ink);
    }

    .section-heading p {
      margin: 14px auto 0;
      max-inline-size: 560px;
      font-size: 17px;
      color: var(--ink-muted);
    }

    .heading-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 2px 16px 4px;
      border-radius: var(--radius-pill);
      vertical-align: baseline;
    }

    .pill-green { background: var(--green-pill); color: var(--green-ink); }
    .pill-blue { background: var(--blue-pill); color: var(--blue-ink); }
    .pill-yellow { background: var(--yellow-pill); color: var(--yellow-ink); }

    /* Horizontal Carousel (Modern Web Guidance carousel pattern) */
    .carousel-shell {
      position: relative;
    }

    .carousel-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 28px;
    }

    .carousel-header .section-heading {
      text-align: left;
      margin: 0;
    }

    .carousel-controls {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .carousel-btn {
      inline-size: 44px;
      block-size: 44px;
      border-radius: 50%;
      border: 1px solid var(--line);
      background: var(--bg);
      color: var(--ink);
      display: grid;
      place-items: center;
      cursor: pointer;
      touch-action: manipulation;
      transition: background-color 0.15s, border-color 0.15s;
    }

    .carousel-btn:hover {
      background: var(--surface-alt);
      border-color: var(--ink-muted);
    }

    .carousel-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .carousel-track {
      display: flex;
      gap: 20px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      overscroll-behavior-x: contain;
      touch-action: manipulation;
      padding: 4px 2px 12px;
      scrollbar-width: none;
    }

    .carousel-track::-webkit-scrollbar { display: none; }

    @media (prefers-reduced-motion: no-preference) {
      .carousel-track { scroll-behavior: smooth; }
    }

    .carousel-card {
      flex: 0 0 min(380px, 84vw);
      scroll-snap-align: start;
      border-radius: var(--radius-card);
      padding: 30px;
      background: var(--surface);
      border: 1px solid var(--line-soft);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 24px;
      min-block-size: 320px;
    }

    .carousel-card.tone-blue { background: var(--surface-blue); border-color: transparent; }
    .carousel-card.tone-green { background: var(--surface-green); border-color: transparent; }
    .carousel-card.tone-yellow { background: var(--surface-yellow); border-color: transparent; }

    .card-eyebrow {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--ink-muted);
      margin-bottom: 10px;
    }

    .carousel-card h3 {
      margin: 0 0 10px;
      font-family: var(--font-display);
      font-size: 23px;
      font-weight: 700;
      line-height: 1.25;
      color: var(--ink);
    }

    .carousel-card p {
      margin: 0;
      font-size: 15px;
      color: var(--ink-subtle);
      line-height: 1.55;
    }

    .card-mini-visual {
      background: rgba(255, 255, 255, 0.85);
      border: 1px solid rgba(32, 33, 36, 0.08);
      border-radius: 16px;
      padding: 14px 16px;
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--ink-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .carousel-markers {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 6px;
      margin-top: 16px;
    }

    .carousel-markers button {
      inline-size: 24px;
      block-size: 24px;
      padding: 0;
      border: 0;
      background: transparent;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .carousel-markers button::before {
      content: "";
      inline-size: 8px;
      block-size: 8px;
      border-radius: 999px;
      background: var(--line);
      transition: inline-size 0.2s, background-color 0.2s;
    }

    .carousel-markers button[aria-current="true"]::before {
      inline-size: 22px;
      background: var(--blue);
    }

    /* Editorial Accordion + Preview Split (Chrome "Make it yours" style) */
    .split-showcase {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
      gap: 40px;
      align-items: center;
    }

    .feature-accordion,
    .split-preview-card {
      min-inline-size: 0;
    }

    .feature-accordion details {
      border-bottom: 1px solid var(--line);
      padding: 18px 0;
    }

    .feature-accordion details:first-of-type {
      border-top: 1px solid var(--line);
    }

    .feature-accordion summary {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: var(--font-display);
      font-size: 20px;
      font-weight: 700;
      color: var(--ink);
      cursor: pointer;
      padding: 4px 0;
    }

    .feature-accordion summary::-webkit-details-marker { display: none; }

    .feature-accordion summary::before {
      content: "+";
      inline-size: 26px;
      block-size: 26px;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--surface-alt);
      color: var(--ink);
      display: grid;
      place-items: center;
      font-size: 16px;
      font-weight: 500;
      transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
    }

    .feature-accordion details[open] > summary::before {
      content: "−";
      background: var(--blue);
      color: #ffffff;
    }

    .feature-accordion details::details-content {
      interpolate-size: allow-keywords;
      overflow: clip;
      contain: layout;
    }

    .feature-accordion details:not([open])::details-content {
      block-size: 0;
    }

    @media (prefers-reduced-motion: no-preference) {
      .feature-accordion details::details-content {
        transition: block-size 0.25s ease, content-visibility 0.25s ease, display 0.25s ease;
        transition-behavior: allow-discrete;
      }
    }

    .accordion-body {
      padding: 10px 0 6px 38px;
      font-size: 15px;
      color: var(--ink-muted);
      line-height: 1.6;
    }

    .split-preview-card {
      background: var(--surface);
      border: 1px solid var(--line-soft);
      border-radius: 28px;
      padding: 32px;
      min-block-size: 360px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 24px;
    }

    .preview-badge {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      padding: 5px 14px;
      border-radius: var(--radius-pill);
      background: var(--surface-blue);
      color: var(--blue-ink);
      font-size: 12px;
      font-weight: 600;
    }

    .preview-title {
      margin: 0 0 8px;
      font-family: var(--font-display);
      font-size: 24px;
      font-weight: 700;
      color: var(--ink);
    }

    .preview-desc {
      margin: 0;
      font-size: 15px;
      color: var(--ink-muted);
    }

    .preview-code {
      background: var(--bg);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 18px;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.65;
      color: var(--ink-subtle);
      margin: 0;
      max-inline-size: 100%;
      overflow-x: auto;
      scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
      scrollbar-width: thin;
    }

    /* 2x2 Safety Cards with Progressive Disclosure (+ Toggle) */
    .safe-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }

    .safe-card {
      border-radius: var(--radius-card);
      padding: 32px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 20px;
      min-block-size: 250px;
      position: relative;
      transition: transform 0.2s ease;
    }

    .safe-card.tone-solid-blue {
      background: var(--blue);
      color: #ffffff;
    }

    .safe-card.tone-ice {
      background: var(--surface-blue);
      color: var(--ink);
    }

    .safe-card.tone-gray {
      background: var(--surface);
      border: 1px solid var(--line-soft);
      color: var(--ink);
    }

    .safe-card.tone-mint {
      background: var(--surface-green);
      color: var(--ink);
    }

    .safe-eyebrow {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      opacity: 0.8;
      margin-bottom: 10px;
    }

    .safe-card h3 {
      margin: 0 0 10px;
      font-family: var(--font-display);
      font-size: 24px;
      font-weight: 700;
      line-height: 1.25;
    }

    .safe-card p {
      margin: 0;
      font-size: 15px;
      line-height: 1.55;
      opacity: 0.9;
    }

    .safe-detail {
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid rgba(128, 128, 128, 0.25);
      font-size: 14px;
      line-height: 1.55;
    }

    .safe-card-foot {
      display: flex;
      justify-content: flex-end;
    }

    .safe-toggle {
      inline-size: 40px;
      block-size: 40px;
      border-radius: 50%;
      border: 1px solid rgba(32, 33, 36, 0.2);
      background: rgba(255, 255, 255, 0.94);
      color: var(--ink);
      font-size: 20px;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: transform 0.2s ease, background-color 0.15s;
    }

    .safe-toggle[aria-expanded="true"] {
      transform: rotate(45deg);
    }

    /* Install Section */
    .install-panel {
      background: var(--surface);
      border: 1px solid var(--line-soft);
      border-radius: 28px;
      padding: 40px 32px;
      text-align: center;
    }

    .install-tabs {
      display: inline-flex;
      gap: 6px;
      padding: 5px;
      border-radius: var(--radius-pill);
      background: var(--bg);
      border: 1px solid var(--line);
      margin: 24px 0 20px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .install-tab {
      min-block-size: 36px;
      padding: 0 16px;
      border-radius: var(--radius-pill);
      border: 0;
      background: transparent;
      color: var(--ink-muted);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
    }

    .install-tab[aria-selected="true"] {
      background: var(--surface-blue);
      color: var(--blue-ink);
      font-weight: 600;
    }

    .install-row {
      max-inline-size: 680px;
      margin: 0 auto;
      background: var(--bg);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 12px 14px 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .install-cmd {
      display: flex;
      align-items: center;
      gap: 10px;
      min-inline-size: 0;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 14px;
      color: var(--ink);
      white-space: nowrap;
      scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
      scrollbar-width: thin;
    }

    .install-prompt {
      color: var(--blue);
      user-select: none;
    }

    .copy-pill {
      flex-shrink: 0;
      min-block-size: 36px;
      padding: 0 18px;
      border-radius: var(--radius-pill);
      border: 0;
      background: var(--blue);
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }

    .copy-pill:hover {
      background: var(--blue-hover);
    }

    .install-links {
      margin-top: 16px;
      display: flex;
      justify-content: center;
      gap: 18px;
      flex-wrap: wrap;
      font-size: 13px;
      color: var(--ink-muted);
    }

    .install-links a {
      color: var(--blue-ink);
      font-weight: 500;
    }

    /* Hairline FAQ */
    .faq-list {
      max-inline-size: 820px;
      margin: 0 auto;
    }

    .faq-list details {
      border-bottom: 1px solid var(--line);
      padding: 20px 0;
    }

    .faq-list details:first-of-type {
      border-top: 1px solid var(--line);
    }

    .faq-list summary {
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 600;
      color: var(--ink);
      cursor: pointer;
    }

    .faq-list summary::-webkit-details-marker { display: none; }

    .faq-list summary::after {
      content: "+";
      font-size: 22px;
      font-weight: 400;
      color: var(--blue);
      flex-shrink: 0;
      transition: transform 0.2s ease;
    }

    .faq-list details[open] > summary::after {
      transform: rotate(45deg);
    }

    .faq-list p {
      margin: 12px 0 0;
      font-size: 15px;
      color: var(--ink-muted);
      line-height: 1.6;
    }

    /* Bottom Blue Banner (Chrome CTA Banner) */
    .bottom-banner {
      margin: 32px 0 80px;
      border-radius: 28px;
      background: var(--blue);
      color: #ffffff;
      padding: 56px 32px;
      text-align: center;
    }

    .bottom-banner h2 {
      margin: 0 0 12px;
      font-family: var(--font-display);
      font-size: clamp(1.9rem, 3.8vw, 2.7rem);
      font-weight: 700;
      letter-spacing: -0.025em;
    }

    .bottom-banner p {
      margin: 0 auto 28px;
      max-inline-size: 520px;
      font-size: 16px;
      opacity: 0.92;
    }

    .banner-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .btn-white-pill {
      display: inline-flex;
      align-items: center;
      min-block-size: 46px;
      padding: 0 26px;
      border-radius: var(--radius-pill);
      background: #ffffff;
      color: var(--blue);
      font-size: 15px;
      font-weight: 600;
    }

    .btn-white-pill:hover {
      background: var(--surface-blue);
    }

    .btn-ghost-white {
      display: inline-flex;
      align-items: center;
      min-block-size: 46px;
      padding: 0 24px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(255, 255, 255, 0.55);
      color: #ffffff;
      font-size: 15px;
      font-weight: 600;
    }

    .btn-ghost-white:hover {
      background: rgba(255, 255, 255, 0.12);
    }

    /* Light Gray Footer */
    .site-footer {
      background: var(--surface);
      border-top: 1px solid var(--line-soft);
      padding: 56px 0 36px;
      color: var(--ink-muted);
      font-size: 14px;
    }

    .footer-cols {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 32px;
      padding-bottom: 40px;
      border-bottom: 1px solid var(--line);
    }

    .footer-cols h3 {
      margin: 0 0 14px;
      font-size: 14px;
      font-weight: 600;
      color: var(--ink);
    }

    .footer-cols ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 10px;
    }

    .footer-cols a:hover {
      color: var(--ink);
      text-decoration: underline;
    }

    .footer-bottom {
      padding-top: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .footer-brand {
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 700;
      color: var(--ink);
    }

    .footer-legal {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    @media (max-width: 960px) {
      .dt-window { min-block-size: 420px; }
      .dt-sidebar, .dt-inspector { display: none; }
      .dt-status-group.is-secondary { display: none; }
      .split-showcase { grid-template-columns: minmax(0, 1fr); gap: 28px; }
      .safe-grid { grid-template-columns: minmax(0, 1fr); }
      .footer-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 640px) {
      .header-inner { gap: 8px; width: calc(100% - 24px); }
      .brand-tag { display: none; }
      .menu-button { padding: 0 12px; min-block-size: 36px; font-size: 13px; }
      .header-cta { padding: 0 14px; min-block-size: 36px; font-size: 13px; }
      .hero { padding: 40px 0 24px; }
      .subnav-sticky { top: 72px; padding-inline: 8px; }
      .subnav-pill { padding: 4px; gap: 2px; }
      .subnav-link { padding: 0 9px; font-size: 12px; min-block-size: 30px; }
      .subnav-cta { padding: 0 11px; font-size: 12px; min-block-size: 30px; margin-inline-start: 2px; }
      .section-block { padding: 48px 0; }
      .studio-showcase { padding: 16px 0 56px; }
      .split-preview-card { padding: 22px; min-block-size: auto; }
      .carousel-header { flex-direction: column; align-items: flex-start; }
      .install-panel { padding: 28px 18px; }
      .install-row { flex-direction: column; align-items: stretch; padding: 14px; }
      .copy-pill { width: 100%; }
      .footer-cols { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header class="site-header" id="siteHeader">
    <div class="header-inner">
      <a href="/" class="brand">
        <span class="brand-mark" aria-hidden="true">
          <img src="/assets/coreblow-vortex.png" width="30" height="30" alt="" style="display:block;object-fit:contain;" />
        </span>
        <span>CoreBlow</span>
        <span class="brand-tag">v2.6</span>
      </a>

      <nav class="site-nav" aria-label="Primary">
        <button
          class="menu-button"
          type="button"
          popovertarget="site-menu"
          popovertargetaction="toggle"
          aria-controls="site-menu"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>
          </svg>
          <span>Menu</span>
        </button>

        <ul id="site-menu" class="site-menu" popover="auto">
          <li><a href="/" aria-current="page">Overview</a></li>
          <li><a href="#studio">Studio</a></li>
          <li><a href="#fast">Microkernel</a></li>
          <li><a href="/corehub">CoreHub</a></li>
          <li><a href="https://docs.coreblow.com" target="_blank" rel="noopener">Docs</a></li>
          <li><a href="https://github.com/coreblow/coreblow" target="_blank" rel="noopener">GitHub</a></li>
        </ul>
      </nav>

      <a href="#install" class="header-cta">Install</a>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">
          The agent OS<br />
          built to be
          <span class="hero-pill-wrap">
            <span class="hero-word-pill" id="heroPill" data-tone="sovereign">sovereign</span>
            <button type="button" class="hero-pause-btn" id="heroPauseBtn" aria-label="Pause rotating headline">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
            </button>
          </span>
        </h1>

        <p class="hero-subtitle">
          12-service microkernel, persistent cognitive memory, and native macOS Studio — running locally under your control.
        </p>

        <div class="hero-actions">
          <a href="#install" class="btn-primary-pill">Install CoreBlow</a>
          <a href="/corehub" class="btn-secondary-pill">Explore CoreHub</a>
        </div>

        <p class="hero-meta">
          CoreBlow v2.6.0 · macOS, Linux &amp; Windows · <a href="https://docs.coreblow.com" target="_blank" rel="noopener">Read docs</a>
        </p>
      </div>
    </section>

    <div class="subnav-sticky">
      <nav class="subnav-pill" aria-label="Page sections">
        <a href="#fast" class="subnav-link" data-section="fast">Fast</a>
        <a href="#memory" class="subnav-link" data-section="memory">Memory</a>
        <a href="#safe" class="subnav-link" data-section="safe">Safe</a>
        <a href="#studio" class="subnav-link" data-section="studio">Studio</a>
        <a href="#faq" class="subnav-link" data-section="faq">FAQ</a>
        <a href="#install" class="subnav-cta">Install</a>
      </nav>
    </div>

    <section class="studio-showcase" id="studio" aria-label="CoreBlow Desktop preview">
      <div class="container">
        <div class="dt-window">
          <!-- Left Sidebar matching apps/desktop/src/components/Sidebar.tsx -->
          <aside class="dt-sidebar" aria-label="Desktop sidebar preview">
            <div class="dt-sidebar-head">
              <div class="dt-sidebar-brand">
                <div class="traffic-lights" aria-hidden="true">
                  <span class="tl tl-red"></span>
                  <span class="tl tl-yellow"></span>
                  <span class="tl tl-green"></span>
                </div>
                <span class="dt-wordmark">COREBLOW</span>
              </div>
              <span class="dt-icon-btn" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18"/></svg>
              </span>
            </div>

            <div class="dt-mode-switch" role="tablist" aria-label="Sidebar mode">
              <button type="button" class="dt-mode-btn" id="dtTabSessions" role="tab" aria-selected="true">SESSIONS</button>
              <button type="button" class="dt-mode-btn" id="dtTabAgent" role="tab" aria-selected="false">AGENT</button>
            </div>

            <div id="dtSessionsPanel">
              <div class="dt-nav-item" style="color:#0f172a;">
                <span class="dt-nav-item-left">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                  New Chat
                </span>
                <span class="dt-kbd">⌘N</span>
              </div>
              <div class="dt-nav-item">
                <span class="dt-nav-item-left">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/></svg>
                  Capabilities
                </span>
              </div>
              <div class="dt-nav-item">
                <span class="dt-nav-item-left">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                  Scheduled jobs
                </span>
              </div>

              <div class="dt-search">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <span>Search chats...</span>
              </div>

              <div class="dt-thread-list">
                <div class="dt-thread is-active">CoreBlow Desktop v2.6</div>
                <div class="dt-thread">6-Tier Decision Router</div>
                <div class="dt-thread">Cory 4-Layer Wiki Sync</div>
                <div class="dt-thread">5-Gate PR Audit</div>
              </div>
            </div>

            <div id="dtAgentPanel" hidden>
              <div class="dt-nav-item" style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;padding:4px 6px;">
                <span>AGENTS</span>
                <span>+</span>
              </div>
              <div class="dt-thread-list">
                <div class="dt-thread is-active">CoreBlow · now</div>
                <div class="dt-thread">War Room Squad · 4m</div>
                <div class="dt-thread">PR Gate Auditor · 18m</div>
                <div class="dt-thread">Cory Scribe · 1h</div>
              </div>
            </div>

            <div class="dt-sidebar-foot" style="margin-top:auto;">
              <div class="dt-nav-item">
                <span class="dt-nav-item-left">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                  Settings
                </span>
                <span class="dt-kbd-box">⌘,</span>
              </div>
            </div>
          </aside>

          <!-- Center Canvas + Topbar + StatusBar matching apps/desktop/src/components/ConversationArea.tsx & Composer.tsx -->
          <div class="dt-main-col">
            <div class="dt-topbar">
              <div></div>
              <button type="button" class="dt-icon-btn is-active" id="dtToggleInspector" title="Toggle Workspace Panel (⌘I)" aria-label="Toggle Workspace Panel" aria-expanded="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M15 3v18"/></svg>
              </button>
            </div>

            <div class="dt-canvas">
              <div class="dt-hero-stack">
                <img src="/assets/coreblow-vortex.png" width="68" height="68" alt="CoreBlow" style="display:block;object-fit:contain;" />

                <div class="dt-brand-title">COREBLOW</div>
                <p class="dt-brand-sub">Say something to get started.</p>

                <div class="dt-composer-wrap">
                  <div class="dt-workspace-bar">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                    <strong>coreblow</strong>
                    <span class="branch">:main ▾</span>
                  </div>

                  <div class="dt-composer">
                    <div class="dt-composer-input">Describe what you want to build, / commands, @ files or sessions</div>
                    <div class="dt-composer-bar">
                      <div class="dt-composer-left">
                        <span class="dt-circle-btn" aria-hidden="true">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                        </span>
                        <span class="dt-perm-pill">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                          Workspace ▾
                        </span>
                      </div>
                      <div class="dt-composer-right">
                        <span class="dt-model-pill">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2"><path d="m12 3 1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/></svg>
                          <strong>Auto</strong>
                          <span>·</span>
                          <span>High</span>
                          <span class="dt-effort-dot"></span>
                        </span>
                        <span class="dt-circle-btn" aria-hidden="true">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/></svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- StatusBar matching apps/desktop/src/components/StatusBar.tsx -->
            <div class="dt-statusbar">
              <div class="dt-status-group">
                <span class="dt-green-dot"></span>
                <span>Gateway ready</span>
                <span style="opacity:0.35;">|</span>
                <span>Local :19496</span>
                <span style="opacity:0.35;">|</span>
                <span>Auto</span>
              </div>
              <div class="dt-status-group is-secondary">
                <span class="dt-estop-chip"><span class="dt-green-dot"></span>E-Stop</span>
                <span class="dt-router-badge">Smart Router</span>
                <span>Layout: <strong style="color:#0d9488;">Pro</strong></span>
                <span style="font-family:var(--font-mono);font-size:10px;color:#94a3b8;">v2.6.0</span>
              </div>
            </div>
          </div>

          <!-- Right Inspector Drawer matching apps/desktop/src/components/InspectorDrawer.tsx -->
          <aside class="dt-inspector" id="dtInspector" aria-label="Start workspace panel">
            <div class="dt-inspector-head">
              <div class="dt-inspector-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"/></svg>
                <span>Start</span>
              </div>
              <div style="display:flex;align-items:center;gap:2px;">
                <span class="dt-icon-btn" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/></svg>
                </span>
                <span class="dt-icon-btn" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg>
                </span>
              </div>
            </div>

            <div class="dt-inspector-body">
              <div class="dt-compass-watermark" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"/></svg>
              </div>

              <div class="dt-start-card">
                <div class="dt-start-left">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="1.8" style="flex-shrink:0;"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                  <div style="min-inline-size:0;">
                    <span class="dt-start-name">Workspace files</span>
                    <span class="dt-start-desc">Browse files in this session's workspace</span>
                  </div>
                </div>
                <span class="dt-kbd-box">⌘P</span>
              </div>

              <div class="dt-start-card">
                <div class="dt-start-left">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="1.8" style="flex-shrink:0;"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
                  <div style="min-inline-size:0;">
                    <span class="dt-start-name">New terminal ▾</span>
                    <span class="dt-start-desc">Run commands in the Session workspace</span>
                  </div>
                </div>
                <span class="dt-kbd-box">⌃\`</span>
              </div>

              <div class="dt-start-card">
                <div class="dt-start-left">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="1.8" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  <div style="min-inline-size:0;">
                    <span class="dt-start-name">Browser</span>
                    <span class="dt-start-desc">Browse web pages</span>
                  </div>
                </div>
                <span class="dt-kbd-box">⌘T</span>
              </div>

              <div class="dt-start-card">
                <div class="dt-start-left">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="1.8" style="flex-shrink:0;"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                  <div>
                    <span class="dt-start-name">More tools</span>
                  </div>
                </div>
                <span style="color:#94a3b8;font-size:12px;">▾</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section-block carousel" id="fast" aria-roledescription="carousel" aria-label="CoreBlow performance features">
      <div class="container carousel-shell">
        <div class="carousel-header">
          <div class="section-heading">
            <h2>The <span class="heading-pill pill-green">fast</span> way to orchestrate agents</h2>
            <p>Built on a 12-service microkernel with isolated runtime state so routing, consensus, and failover stay predictable.</p>
          </div>
          <div class="carousel-controls">
            <button type="button" class="carousel-btn" data-direction="previous" aria-label="Previous slide">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button type="button" class="carousel-btn" data-direction="next" aria-label="Next slide">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <div class="carousel-track" id="fastTrack" tabindex="0" role="group" aria-label="Performance highlights">
          <article class="carousel-card tone-green" role="group" aria-roledescription="slide" aria-label="1 of 4" data-marker-name="Microkernel Boot">
            <div>
              <div class="card-eyebrow">Microkernel</div>
              <h3>Boots in under 1ms</h3>
              <p>A 12-service microkernel runtime starts cleanly in sub-millisecond time without heavy daemon bloat.</p>
            </div>
            <div class="card-mini-visual">
              <span>microkernel.boot()</span>
              <strong style="color:var(--green-ink);">0.84 ms</strong>
            </div>
          </article>

          <article class="carousel-card tone-blue" role="group" aria-roledescription="slide" aria-label="2 of 4" data-marker-name="Decision Router">
            <div>
              <div class="card-eyebrow">6-Tier Router</div>
              <h3>Right model for every turn</h3>
              <p>Heuristic classifier routes triage (&lt;50ms), coding, deep reasoning, vision, and local tiers automatically.</p>
            </div>
            <div class="card-mini-visual">
              <span>route.triage</span>
              <strong style="color:var(--blue-ink);">42 ms</strong>
            </div>
          </article>

          <article class="carousel-card" role="group" aria-roledescription="slide" aria-label="3 of 4" data-marker-name="War Rooms">
            <div>
              <div class="card-eyebrow">War Rooms</div>
              <h3>Parallel squad consensus</h3>
              <p>Lead, Coder, Auditor, and Verifier agents coordinate on a Kanban DAG before merging changes to disk.</p>
            </div>
            <div class="card-mini-visual">
              <span>swarm.consensus</span>
              <strong>4 / 4 ready</strong>
            </div>
          </article>

          <article class="carousel-card tone-yellow" role="group" aria-roledescription="slide" aria-label="4 of 4" data-marker-name="Hot Failover">
            <div>
              <div class="card-eyebrow">Daybreak Failover</div>
              <h3>Never stalls offline</h3>
              <p>Seamlessly switches to air-gapped Ollama or vLLM models whenever cloud endpoints rate-limit or drop.</p>
            </div>
            <div class="card-mini-visual">
              <span>failover.local</span>
              <strong style="color:var(--yellow-ink);">Ollama ready</strong>
            </div>
          </article>
        </div>

        <p class="visually-hidden" id="fastStatus" role="status" aria-live="polite"></p>
        <nav class="carousel-markers" id="fastMarkers" aria-label="Choose a slide"></nav>
      </div>
    </section>

    <section class="section-block" id="memory">
      <div class="container">
        <div class="section-heading">
          <h2>Memory that <span class="heading-pill pill-blue">learns</span> with you</h2>
          <p>Persistent context, self-learning skills, and native surfaces across all your devices.</p>
        </div>

        <div class="split-showcase">
          <div class="feature-accordion" id="memoryAccordion">
            <details name="memory-item" open data-preview="memory">
              <summary>Cory 4-Layer Memory &amp; Wiki</summary>
              <div class="accordion-body">
                Compiles conversation history into structured, version-controlled markdown wiki pages (USER.md, MEMORY.md, CONSTRAINTS.md) with zero-stall background compaction.
              </div>
            </details>
            <details name="memory-item" data-preview="evoloop">
              <summary>Closed-Loop EvoLoop Skills</summary>
              <div class="accordion-body">
                Distills developer correction workflows into production SKILL.md V2 packages ranked via Wilson score confidence.
              </div>
            </details>
            <details name="memory-item" data-preview="mcp">
              <summary>Live Sovereign MCP Bridge</summary>
              <div class="accordion-body">
                Pure Model Context Protocol stdio multiplexer connecting developer tools, browsers, databases, and filesystem inspectors deterministically.
              </div>
            </details>
            <details name="memory-item" data-preview="surfaces">
              <summary>Omni-Platform Native Surfaces</summary>
              <div class="accordion-body">
                Run natively on macOS Studio (Swift 6.2 + MLX voice), iOS &amp; watchOS, Android (Jetpack Compose), CoreChat Go CLI, Windows WSL, and ESP32 nodes.
              </div>
            </details>
          </div>

          <div class="split-preview-card" id="memoryPreview">
            <div>
              <span class="preview-badge" id="previewBadge">Cory Wiki</span>
              <h3 class="preview-title" id="previewTitle" style="margin-top:14px;">Structured markdown you own</h3>
              <p class="preview-desc" id="previewDesc">Every preference, architecture constraint, and solved lesson stays readable in plain git-tracked files.</p>
            </div>
            <pre class="preview-code" id="previewCode">~/.coreblow/wiki/
├── USER.md         # Preferences &amp; workflow
├── MEMORY.md       # Long-term context
└── CONSTRAINTS.md  # Locked invariants</pre>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" id="safe">
      <div class="container">
        <div class="section-heading">
          <h2>Stay <span class="heading-pill pill-blue">safe</span> while agents ship</h2>
          <p>Deterministic verification gates keep secrets, paths, and builds protected on every autonomous edit.</p>
        </div>

        <div class="safe-grid">
          <article class="safe-card tone-solid-blue">
            <div>
              <div class="safe-eyebrow">5-Gate Workflow</div>
              <h3>Verified before any PR opens</h3>
              <p>Typecheck, Oxlint, unit tests, secret scanning, and path sovereignty all pass before merge.</p>
              <div class="safe-detail" id="safe-d1" hidden>
                Runs pre-flight checks locally in isolated worktrees with 1-click merge or instant rollback if any gate regresses.
              </div>
            </div>
            <div class="safe-card-foot">
              <button type="button" class="safe-toggle" aria-expanded="false" aria-controls="safe-d1" aria-label="More about 5-Gate Workflow">+</button>
            </div>
          </article>

          <article class="safe-card tone-ice">
            <div>
              <div class="safe-eyebrow">Sandboxing</div>
              <h3>Scoped tool execution</h3>
              <p>Every MCP tool and file operation executes inside explicit permission and path boundaries.</p>
              <div class="safe-detail" id="safe-d2" hidden>
                Worktree isolation prevents concurrent agents from clobbering uncommitted changes or leaking environment secrets.
              </div>
            </div>
            <div class="safe-card-foot">
              <button type="button" class="safe-toggle" aria-expanded="false" aria-controls="safe-d2" aria-label="More about Sandboxing">+</button>
            </div>
          </article>

          <article class="safe-card tone-gray">
            <div>
              <div class="safe-eyebrow">EvoLoop Invariants</div>
              <h3>Locked skill safety</h3>
              <p>Critical rules are sealed with tamper-resistant invariants so learned updates never bypass guardrails.</p>
              <div class="safe-detail" id="safe-d3" hidden>
                Only workflows verified with Wilson score lower-bound confidence are promoted into active team skills.
              </div>
            </div>
            <div class="safe-card-foot">
              <button type="button" class="safe-toggle" aria-expanded="false" aria-controls="safe-d3" aria-label="More about EvoLoop Invariants">+</button>
            </div>
          </article>

          <article class="safe-card tone-mint">
            <div>
              <div class="safe-eyebrow">Sovereignty</div>
              <h3>Local-first by default</h3>
              <p>Your code, wiki memory, and credentials stay on your machine under Apache-2.0.</p>
              <div class="safe-detail" id="safe-d4" hidden>
                Supports completely air-gapped local inference via Ollama and vLLM alongside cloud providers.
              </div>
            </div>
            <div class="safe-card-foot">
              <button type="button" class="safe-toggle" aria-expanded="false" aria-controls="safe-d4" aria-label="More about Sovereignty">+</button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section-block" id="install">
      <div class="container">
        <div class="install-panel">
          <div class="section-heading" style="margin-bottom:8px;">
            <h2>Install in one command</h2>
            <p>Choose your platform to install the CoreBlow CLI and onboard the microkernel daemon.</p>
          </div>

          <div class="install-tabs" role="tablist" aria-label="Installer platform">
            <button type="button" class="install-tab" role="tab" id="tabCurl" aria-selected="true">macOS / Linux</button>
            <button type="button" class="install-tab" role="tab" id="tabWin" aria-selected="false">Windows</button>
            <button type="button" class="install-tab" role="tab" id="tabNpm" aria-selected="false">npm global</button>
          </div>

          <div class="install-row">
            <div class="install-cmd">
              <span class="install-prompt" id="cmdPrompt">$</span>
              <code id="cmdText">curl -fsSL https://coreblow.com/install.sh | bash</code>
            </div>
            <button type="button" class="copy-pill" id="copyBtn">Copy</button>
          </div>

          <div class="install-links">
            <a href="/install.sh">install.sh</a>
            <a href="/install-cli.sh">install-cli.sh</a>
            <a href="/install.ps1">install.ps1</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" id="faq">
      <div class="container">
        <div class="section-heading">
          <h2>Frequently asked questions</h2>
        </div>

        <div class="faq-list">
          <details>
            <summary>How is CoreBlow licensed and hosted?</summary>
            <p>CoreBlow is released under the Apache-2.0 open-source license and runs locally on your own workstation or servers, with no vendor lock-in.</p>
          </details>
          <details>
            <summary>Can CoreBlow run offline with local models?</summary>
            <p>Yes. The 6-Tier Decision Router includes Daybreak hot failover to local Ollama and vLLM endpoints so agents continue operating cleanly offline.</p>
          </details>
          <details>
            <summary>What is CoreHub?</summary>
            <p>CoreHub is the official directory for verified CoreBlow skills, plugins, providers, and channel integrations — inspectable and installable via CLI.</p>
          </details>
          <details>
            <summary>Which platforms are supported?</summary>
            <p>CoreBlow runs on macOS (including native Apple Silicon Studio), Linux, and Windows via WSL/PowerShell, with companion surfaces for iOS, watchOS, Android, and ESP32.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="container">
      <div class="bottom-banner">
        <h2>Explore the CoreBlow ecosystem</h2>
        <p>Browse verified skills and gateway plugins on CoreHub, or dive into the architecture documentation.</p>
        <div class="banner-actions">
          <a href="/corehub" class="btn-white-pill">Explore CoreHub Store</a>
          <a href="https://docs.coreblow.com" class="btn-ghost-white" target="_blank" rel="noopener">Read Documentation</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-cols">
        <div>
          <h3>CoreBlow</h3>
          <ul>
            <li><a href="#studio">macOS Studio</a></li>
            <li><a href="#fast">Microkernel</a></li>
            <li><a href="#memory">Cory Memory</a></li>
            <li><a href="#safe">5-Gate Safety</a></li>
          </ul>
        </div>
        <div>
          <h3>CoreHub</h3>
          <ul>
            <li><a href="/corehub">Explore Store</a></li>
            <li><a href="/corehub?kind=skill#directory">Skills</a></li>
            <li><a href="/corehub?kind=plugin#directory">Plugins</a></li>
            <li><a href="/corehub#publishers">Publishers</a></li>
          </ul>
        </div>
        <div>
          <h3>Developers</h3>
          <ul>
            <li><a href="https://docs.coreblow.com" target="_blank" rel="noopener">Documentation</a></li>
            <li><a href="https://github.com/coreblow/coreblow" target="_blank" rel="noopener">GitHub Repo</a></li>
            <li><a href="/health">Health Status</a></li>
          </ul>
        </div>
        <div>
          <h3>Installers</h3>
          <ul>
            <li><a href="/install.sh">install.sh</a></li>
            <li><a href="/install-cli.sh">install-cli.sh</a></li>
            <li><a href="/install.ps1">install.ps1</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-brand">CoreBlow</div>
        <div class="footer-legal">
          <span>Released under Apache-2.0</span>
          <a href="https://github.com/coreblow/coreblow" target="_blank" rel="noopener">GitHub</a>
          <a href="https://docs.coreblow.com" target="_blank" rel="noopener">Docs</a>
        </div>
      </div>
    </div>
  </footer>

  <script type="module">
    const header = document.getElementById("siteHeader");
    const headerInner = header.querySelector(".header-inner");
    const siteMenu = document.getElementById("site-menu");
    const menuBtn = header.querySelector('[popovertarget="site-menu"]');
    const hasNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");
    let lastHeaderWidth = 0;

    function isPopoverOpen() {
      return hasNativePopover
        ? siteMenu.matches(":popover-open")
        : siteMenu.classList.contains("is-popover-open");
    }

    function setPopoverOpen(open) {
      if (hasNativePopover) {
        try {
          if (open) siteMenu.showPopover();
          else siteMenu.hidePopover();
        } catch {}
      } else {
        siteMenu.classList.toggle("is-popover-open", open);
        menuBtn?.setAttribute("aria-expanded", String(open));
      }
    }

    if (!hasNativePopover && menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        setPopoverOpen(!isPopoverOpen());
      });
      document.addEventListener("click", (event) => {
        if (isPopoverOpen() && !siteMenu.contains(event.target) && event.target !== menuBtn) {
          setPopoverOpen(false);
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isPopoverOpen()) setPopoverOpen(false);
      });
    }

    function updateNavLayout() {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains("is-wide");
      if (!wasWide && currentWidth <= lastHeaderWidth && lastHeaderWidth > 0) return;
      lastHeaderWidth = currentWidth;

      const wasOpen = !wasWide && isPopoverOpen();
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      siteMenu.removeAttribute("popover");

      const fits = headerInner.scrollWidth <= headerInner.clientWidth;
      if (!fits) {
        header.classList.remove("is-wide");
        siteMenu.setAttribute("popover", "auto");
        if (wasOpen) setPopoverOpen(true);
      } else {
        siteMenu.classList.remove("is-popover-open");
      }
      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    }

    const navObserver = new ResizeObserver(() => updateNavLayout());
    navObserver.observe(header);
    navObserver.observe(siteMenu);
    updateNavLayout();

    siteMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => {
        if (!header.classList.contains("is-wide") && isPopoverOpen()) {
          setPopoverOpen(false);
        }
      });
    });

    const heroPill = document.getElementById("heroPill");
    const heroPauseBtn = document.getElementById("heroPauseBtn");
    const heroWords = [
      { text: "sovereign", tone: "sovereign" },
      { text: "fast", tone: "fast" },
      { text: "yours", tone: "yours" }
    ];
    let wordIndex = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isPaused = reducedMotion.matches;
    let heroTimer = null;

    function renderPauseButton() {
      heroPauseBtn.setAttribute("aria-label", isPaused ? "Play rotating headline" : "Pause rotating headline");
      heroPauseBtn.innerHTML = isPaused
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    }

    function startHeroCycle() {
      clearInterval(heroTimer);
      if (isPaused) return;
      heroTimer = setInterval(() => {
        wordIndex = (wordIndex + 1) % heroWords.length;
        heroPill.textContent = heroWords[wordIndex].text;
        heroPill.dataset.tone = heroWords[wordIndex].tone;
      }, 2600);
    }

    heroPauseBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      renderPauseButton();
      startHeroCycle();
    });

    renderPauseButton();
    startHeroCycle();

    const subnavLinks = Array.from(document.querySelectorAll(".subnav-link"));
    const spySections = subnavLinks
      .map((link) => ({ link, el: document.getElementById(link.dataset.section) }))
      .filter((item) => item.el);

    if ("IntersectionObserver" in window && spySections.length) {
      const spy = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          subnavLinks.forEach((l) => {
            if (l.dataset.section === id) l.setAttribute("aria-current", "true");
            else l.removeAttribute("aria-current");
          });
        }
      }, { rootMargin: "-35% 0px -55% 0px" });
      spySections.forEach((s) => spy.observe(s.el));
    }

    const fastTrack = document.getElementById("fastTrack");
    const fastMarkers = document.getElementById("fastMarkers");
    const fastStatus = document.getElementById("fastStatus");
    const slides = Array.from(fastTrack.children);
    const prevBtn = document.querySelector('#fast [data-direction="previous"]');
    const nextBtn = document.querySelector('#fast [data-direction="next"]');
    let settledIndex = 0;

    slides.forEach((slide, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", slide.dataset.markerName || ("Go to slide " + (idx + 1)));
      if (idx === 0) dot.setAttribute("aria-current", "true");
      dot.addEventListener("click", () => {
        fastTrack.scrollTo({ left: slide.offsetLeft - fastTrack.offsetLeft });
      });
      fastMarkers.appendChild(dot);
    });

    const markerButtons = Array.from(fastMarkers.querySelectorAll("button"));

    function getNearestSlideIndex() {
      const scrollLeft = fastTrack.scrollLeft;
      let bestIdx = 0;
      let bestDist = Infinity;
      slides.forEach((slide, idx) => {
        const dist = Math.abs((slide.offsetLeft - fastTrack.offsetLeft) - scrollLeft);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }

    function syncCarouselMarkers(idx) {
      markerButtons.forEach((btn, i) => {
        if (i === idx) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
      });
    }

    function settleCarousel() {
      const idx = getNearestSlideIndex();
      syncCarouselMarkers(idx);
      if (idx !== settledIndex) {
        settledIndex = idx;
        fastStatus.textContent = "Slide " + (idx + 1) + " of " + slides.length;
      }
      prevBtn.disabled = idx === 0 && fastTrack.scrollLeft <= 2;
      const atEnd = fastTrack.scrollLeft + fastTrack.clientWidth >= fastTrack.scrollWidth - 4;
      nextBtn.disabled = atEnd;
    }

    prevBtn.addEventListener("click", () => {
      const current = getNearestSlideIndex();
      const targetIdx = current <= 0 ? slides.length - 1 : current - 1;
      const target = slides[targetIdx];
      fastTrack.scrollTo({ left: target.offsetLeft - fastTrack.offsetLeft });
    });

    nextBtn.addEventListener("click", () => {
      const current = getNearestSlideIndex();
      const targetIdx = current >= slides.length - 1 ? 0 : current + 1;
      const target = slides[targetIdx];
      fastTrack.scrollTo({ left: target.offsetLeft - fastTrack.offsetLeft });
    });

    let rafPending = false;
    let fallbackSettleTimer = null;
    fastTrack.addEventListener("scroll", () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          syncCarouselMarkers(getNearestSlideIndex());
        });
      }
      if (!("onscrollend" in window)) {
        clearTimeout(fallbackSettleTimer);
        fallbackSettleTimer = setTimeout(settleCarousel, 120);
      }
    }, { passive: true });

    if ("onscrollend" in window) {
      fastTrack.addEventListener("scrollend", settleCarousel);
    }

    const NL = String.fromCharCode(10);
    const previews = {
      memory: {
        badge: "Cory Wiki",
        title: "Structured markdown you own",
        desc: "Every preference, architecture constraint, and solved lesson stays readable in plain git-tracked files.",
        code: [
          "~/.coreblow/wiki/",
          "├── USER.md         # Preferences & workflow",
          "├── MEMORY.md       # Long-term context",
          "└── CONSTRAINTS.md  # Locked invariants"
        ].join(NL)
      },
      evoloop: {
        badge: "EvoLoop V2",
        title: "Self-learning skill synthesis",
        desc: "Every correction becomes a repeatable SKILL.md package ranked by Wilson confidence.",
        code: [
          "coreblow skill promote ./my-workflow",
          "✓ Validated invariants (locked)",
          "✓ Confidence score: 0.94",
          "✓ Ready across War Room agents"
        ].join(NL)
      },
      mcp: {
        badge: "MCP Bridge",
        title: "Deterministic tool multiplexing",
        desc: "Connect browsers, databases, and inspectors over stdio with strict sandboxing.",
        code: [
          "mcp.bridge.attach('browser', { sandbox: true })",
          "mcp.bridge.attach('postgres', { readOnly: true })",
          "✓ 0 leaked descriptors"
        ].join(NL)
      },
      surfaces: {
        badge: "Omni-Platform",
        title: "One agent OS across every device",
        desc: "Native Swift macOS Studio, iOS, Jetpack Compose Android, Go CLI, Windows WSL, and ESP32.",
        code: [
          "macOS Studio   Swift 6.2 · MLX RTF <= 0.4",
          "iOS / watchOS  Native companion",
          "CoreChat       Go zero-dep terminal UI"
        ].join(NL)
      }
    };

    const previewBadge = document.getElementById("previewBadge");
    const previewTitle = document.getElementById("previewTitle");
    const previewDesc = document.getElementById("previewDesc");
    const previewCode = document.getElementById("previewCode");

    document.getElementById("memoryAccordion").addEventListener("toggle", (event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !details.open) return;
      if (!Object.hasOwn(HTMLDetailsElement.prototype, "name") && details.hasAttribute("name")) {
        for (const other of document.querySelectorAll('details[name="' + CSS.escape(details.getAttribute("name")) + '"]')) {
          if (other !== details) other.open = false;
        }
      }
      const data = previews[details.dataset.preview];
      if (!data) return;
      previewBadge.textContent = data.badge;
      previewTitle.textContent = data.title;
      previewDesc.textContent = data.desc;
      previewCode.textContent = data.code;
    }, true);

    document.querySelectorAll(".safe-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });
    });

    const installerCommands = {
      tabCurl: { prompt: "$", cmd: "curl -fsSL https://coreblow.com/install.sh | bash" },
      tabWin: { prompt: ">", cmd: "irm https://coreblow.com/install.ps1 | iex" },
      tabNpm: { prompt: "$", cmd: "npm install -g coreblow && coreblow onboard --install-daemon" }
    };

    const installTabs = Array.from(document.querySelectorAll(".install-tab"));
    const cmdPrompt = document.getElementById("cmdPrompt");
    const cmdText = document.getElementById("cmdText");
    const copyBtn = document.getElementById("copyBtn");

    installTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        installTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        const cfg = installerCommands[tab.id];
        if (!cfg) return;
        cmdPrompt.textContent = cfg.prompt;
        cmdText.textContent = cfg.cmd;
      });
    });

    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(cmdText.textContent).then(() => {
        copyBtn.textContent = "Copied!";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
      }).catch(() => {});
    });

    const dtTabSessions = document.getElementById("dtTabSessions");
    const dtTabAgent = document.getElementById("dtTabAgent");
    const dtSessionsPanel = document.getElementById("dtSessionsPanel");
    const dtAgentPanel = document.getElementById("dtAgentPanel");
    const dtToggleInspector = document.getElementById("dtToggleInspector");
    const dtInspector = document.getElementById("dtInspector");

    if (dtTabSessions && dtTabAgent) {
      dtTabSessions.addEventListener("click", () => {
        dtTabSessions.setAttribute("aria-selected", "true");
        dtTabAgent.setAttribute("aria-selected", "false");
        dtSessionsPanel.hidden = false;
        dtAgentPanel.hidden = true;
      });
      dtTabAgent.addEventListener("click", () => {
        dtTabAgent.setAttribute("aria-selected", "true");
        dtTabSessions.setAttribute("aria-selected", "false");
        dtAgentPanel.hidden = false;
        dtSessionsPanel.hidden = true;
      });
    }

    if (dtToggleInspector && dtInspector) {
      dtToggleInspector.addEventListener("click", () => {
        const isOpen = !dtInspector.hidden;
        dtInspector.hidden = isOpen;
        dtToggleInspector.classList.toggle("is-active", !isOpen);
        dtToggleInspector.setAttribute("aria-expanded", String(!isOpen));
      });
    }
  </script>
</body>
</html>`;

const COREBLOW_VORTEX_PNG_BASE64 = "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";

const MASCOT_SVG = `<svg class="uploaded-mascot-svg" viewBox="0 0 1254 1254" role="img" aria-label="CoreBlow octopus mascot" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="uploadedEyeGradient" cx="35%" cy="30%" r="70%">
      <stop offset="0" stop-color="#6c432a"/>
      <stop offset="0.5" stop-color="#452514"/>
      <stop offset="1" stop-color="#221006"/>
    </radialGradient>
  </defs>
  <style>
    .moving-eye-shine {
      animation: eye-look 4.8s ease-in-out infinite;
      transform-box: fill-box;
      transform-origin: center;
    }

    @keyframes eye-look {
      0%, 16%, 100% { transform: translate(0, 0); }
      31% { transform: translate(16px, -6px); }
      52% { transform: translate(-14px, 7px); }
      73% { transform: translate(10px, 10px); }
      86% { transform: translate(-7px, -5px); }
    }

    @media (prefers-reduced-motion: reduce) {
      .moving-eye-shine { animation: none; }
    }
  </style>

  <image href="/dev/mascot.png" width="1254" height="1254" preserveAspectRatio="xMidYMid meet"/>

  <g class="eye-layer">
    <circle cx="482" cy="596" r="57" fill="url(#uploadedEyeGradient)"/>
    <circle cx="746" cy="596" r="57" fill="url(#uploadedEyeGradient)"/>
    <g class="moving-eye-shine">
      <circle cx="470" cy="575" r="20" fill="#fff"/>
      <circle cx="734" cy="575" r="20" fill="#fff"/>
      <circle cx="470" cy="575" r="20" fill="none" stroke="#1c0d08" stroke-opacity="0.16" stroke-width="2"/>
      <circle cx="734" cy="575" r="20" fill="none" stroke="#1c0d08" stroke-opacity="0.16" stroke-width="2"/>
    </g>
  </g>
</svg>`;

const DEV_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CoreBlow - Personal AI Assistant</title>
  <meta name="description" content="CoreBlow is a personal AI assistant built to run real work across your tools." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #ffffff;
      --text: #202124;
      --ink: #202124;
      --muted: #5f6368;
      --soft: #5f6368;
      --panel: #ffffff;
      --line: rgba(60,64,67,0.14);
      --blue: #1a73e8;
      --green: #188038;
      --yellow: #fbbc04;
      --red: #ea4335;
      --coral: #ee6352;
      --cyan: #39d5ff;
    }

    html { min-height: 100%; background: var(--bg); }

    body {
      min-height: 100%;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--text);
      background:
        radial-gradient(circle at 15% 8%, rgba(66,133,244,0.14), transparent 30%),
        radial-gradient(circle at 88% 12%, rgba(234,67,53,0.12), transparent 30%),
        radial-gradient(circle at 74% 74%, rgba(52,168,83,0.12), transparent 32%),
        linear-gradient(180deg, #ffffff 0%, #f8fbff 62%, #ffffff 100%);
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    .page {
      position: relative;
      min-height: 100svh;
      isolation: isolate;
    }

    .page::before,
    .page::after {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: -2;
    }

    .page::before {
      background-image:
        radial-gradient(circle, rgba(66,133,244,0.18) 0 1px, transparent 1.5px),
        radial-gradient(circle, rgba(234,67,53,0.14) 0 1px, transparent 1.5px),
        radial-gradient(circle, rgba(251,188,4,0.16) 0 1px, transparent 1.5px);
      background-position: 38px 46px, 220px 148px, 104px 286px;
      background-size: 190px 190px, 260px 260px, 330px 330px;
      opacity: 0.14;
    }

    .page::after {
      background:
        linear-gradient(rgba(60,64,67,0.018) 1px, transparent 1px),
        linear-gradient(90deg, rgba(60,64,67,0.018) 1px, transparent 1px);
      background-size: 96px 96px;
      mask-image: linear-gradient(to bottom, transparent, black 18%, black 78%, transparent);
      opacity: 0.36;
      z-index: -1;
    }

    .topbar {
      position: sticky;
      top: 0;
      left: 0;
      right: 0;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 24px;
      width: min(1160px, calc(100% - 40px));
      margin: 0 auto;
      padding: 14px 0;
      color: #3c4043;
      font-size: 14px;
      font-weight: 700;
      z-index: 20;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 44px;
      border: 1px solid rgba(218,220,224,0.95);
      background: rgba(255,255,255,0.9);
      padding: 4px;
      border-radius: 999px;
      backdrop-filter: blur(18px);
    }

    .nav-links a,
    .nav-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 34px;
      padding: 0 13px;
      border-radius: 999px;
      color: #5f6368;
      font-size: 13px;
      font-weight: 800;
      text-decoration: none;
      white-space: nowrap;
    }

    .nav-action {
      background: #1a73e8;
      color: #fff;
    }

    .nav-links a.nav-action {
      color: #fff;
    }

    .brand-mark-small {
      width: 20px;
      height: 20px;
      color: var(--blue);
    }

    .hero {
      min-height: 74svh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: min(1160px, calc(100% - 40px));
      margin: 0 auto;
      padding: 66px 0 34px;
      text-align: center;
    }

    .uploaded-mascot {
      width: 132px;
      height: 132px;
      margin-bottom: 24px;
      overflow: visible;
      filter:
        drop-shadow(0 18px 34px rgba(234,67,53,0.22))
        drop-shadow(0 0 22px rgba(26,115,232,0.1));
      animation:
        rise 700ms ease both,
        mascot-float 5.6s ease-in-out 900ms infinite;
    }

    .uploaded-mascot svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .title {
      margin: 0;
      max-width: 980px;
      font-size: clamp(52px, 8vw, 104px);
      line-height: 1;
      font-weight: 900;
      letter-spacing: 0;
      color: #202124;
      text-shadow: none;
      animation: rise 700ms 70ms ease both;
    }

    .title-main {
      display: inline-block;
      background: none;
      -webkit-background-clip: initial;
      background-clip: initial;
      -webkit-text-fill-color: currentColor;
      color: #202124;
    }

    .tagline {
      margin-top: 28px;
      color: #3c4043;
      font-size: clamp(18px, 2vw, 24px);
      line-height: 1.55;
      font-weight: 800;
      text-transform: none;
      letter-spacing: 0;
      text-shadow: none;
      animation: rise 700ms 130ms ease both;
    }

    .description {
      width: min(820px, 100%);
      margin-top: 18px;
      color: #5f6368;
      font-size: clamp(17px, 1.9vw, 22px);
      line-height: 1.62;
      font-weight: 500;
      animation: rise 700ms 190ms ease both;
    }

    .browser-preview {
      width: min(1040px, calc(100% - 40px));
      margin: 0 auto 46px;
      overflow: hidden;
      border: 1px solid #dadce0;
      border-radius: 26px;
      background: #fff;
      color: #202124;
      box-shadow: 0 26px 80px rgba(60,64,67,0.18);
      animation: rise 700ms 320ms ease both;
    }

    .browser-bar {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 14px;
      align-items: center;
      min-height: 56px;
      padding: 0 18px;
      border-bottom: 1px solid rgba(0,0,0,0.08);
      background: #f1f5f9;
    }

    .window-dots,
    .browser-icons {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .window-dots span {
      width: 11px;
      height: 11px;
      border-radius: 999px;
    }

    .window-dots span:nth-child(1) { background: var(--red); }
    .window-dots span:nth-child(2) { background: var(--yellow); }
    .window-dots span:nth-child(3) { background: var(--green); }

    .omnibox {
      min-width: 0;
      height: 36px;
      display: flex;
      align-items: center;
      gap: 10px;
      border-radius: 999px;
      background: #fff;
      padding: 0 14px;
      color: #5f6368;
      font-size: 14px;
      font-weight: 700;
      box-shadow: inset 0 0 0 1px rgba(0,0,0,0.08);
    }

    .browser-icons span {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: #fff;
      box-shadow: inset 0 0 0 1px rgba(0,0,0,0.08);
    }

    .browser-canvas {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      min-height: 310px;
      background:
        radial-gradient(circle at 18% 20%, rgba(234,67,53,0.16), transparent 34%),
        radial-gradient(circle at 90% 15%, rgba(26,115,232,0.18), transparent 32%),
        linear-gradient(135deg, #fff 0%, #f8fbff 100%);
    }

    .conversation-pane {
      padding: 34px;
      display: grid;
      align-content: center;
      gap: 16px;
    }

    .chat-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .chat-row.alt {
      justify-content: flex-end;
    }

    .chat-avatar {
      width: 38px;
      height: 38px;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--red), var(--yellow));
      flex: none;
    }

    .chat-bubble {
      max-width: 74%;
      border-radius: 22px;
      padding: 14px 16px;
      background: #eef3ff;
      color: #202124;
      font-size: 15px;
      font-weight: 750;
      line-height: 1.42;
    }

    .chat-row.alt .chat-bubble {
      background: #e6f4ea;
      color: #174c2f;
    }

    .workflow-pane {
      position: relative;
      padding: 34px;
      display: grid;
      align-content: center;
      gap: 14px;
      border-left: 1px solid rgba(0,0,0,0.08);
      background: rgba(255,255,255,0.68);
    }

    .workflow-title {
      font-size: 13px;
      color: #5f6368;
      font-weight: 900;
      text-transform: uppercase;
    }

    .workflow-step {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 52px;
      padding: 0 16px;
      border-radius: 999px;
      background: #fff;
      box-shadow: 0 10px 30px rgba(60,64,67,0.14);
      color: #202124;
      font-weight: 800;
    }

    .step-dot {
      width: 12px;
      height: 12px;
      border-radius: 999px;
      background: var(--blue);
    }

    .workflow-step:nth-of-type(3) .step-dot { background: var(--green); }
    .workflow-step:nth-of-type(4) .step-dot { background: var(--yellow); }
    .workflow-step:nth-of-type(5) .step-dot { background: var(--red); }

    .chrome-ring {
      position: absolute;
      right: 24px;
      top: 24px;
      width: 56px;
      height: 56px;
      border-radius: 999px;
      background:
        conic-gradient(var(--red) 0 25%, var(--yellow) 0 50%, var(--green) 0 75%, var(--blue) 0);
      opacity: 0.78;
    }

    .chrome-ring::after {
      content: "";
      position: absolute;
      inset: 16px;
      border-radius: 999px;
      background: #fff;
    }

    .teaser {
      width: min(1040px, calc(100% - 40px));
      margin: 0 auto 40px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }

    .teaser-card {
      min-height: 116px;
      padding: 22px;
      border: 1px solid #dadce0;
      border-radius: 22px;
      background: #fff;
      box-shadow: 0 12px 34px rgba(60,64,67,0.1);
    }

    .teaser-label {
      color: var(--soft);
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0;
      margin-bottom: 12px;
    }

    .teaser-text {
      color: #202124;
      font-size: 17px;
      line-height: 1.45;
      font-weight: 700;
    }

    .footer {
      width: min(1120px, calc(100% - 40px));
      margin: 0 auto;
      padding: 0 0 28px;
      color: #5f6368;
      font-size: 13px;
      text-align: center;
    }

    @keyframes rise {
      from { opacity: 0; transform: translateY(14px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes mascot-float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }

    @media (prefers-reduced-motion: reduce) {
      .uploaded-mascot {
        animation: rise 700ms ease both;
      }
    }

    @media (max-width: 760px) {
      .topbar {
        width: min(100% - 28px, 1120px);
        padding-top: 12px;
        display: none;
      }

      .nav-links { display: none; }

      .hero {
        width: calc(100% - 28px);
        min-height: 74svh;
        padding: 58px 0 30px;
      }

      .uploaded-mascot {
        width: 110px;
        height: 110px;
        margin-bottom: 24px;
      }

      .title { font-size: 56px; }

      .tagline {
        margin-top: 20px;
        font-size: 14px;
      }

      .description {
        margin-top: 20px;
        font-size: 17px;
        line-height: 1.58;
      }

      .browser-preview {
        width: calc(100% - 28px);
        border-radius: 18px;
      }

      .browser-bar {
        grid-template-columns: auto 1fr;
      }

      .browser-icons { display: none; }

      .omnibox {
        font-size: 12px;
      }

      .browser-canvas {
        grid-template-columns: 1fr;
      }

      .conversation-pane,
      .workflow-pane {
        padding: 24px;
      }

      .workflow-pane {
        border-left: 0;
        border-top: 1px solid rgba(0,0,0,0.08);
      }

      .teaser {
        width: calc(100% - 28px);
        grid-template-columns: 1fr;
      }

      .teaser-card { min-height: auto; }
    }
  </style>
</head>
<body>
  <main class="page">
    <header class="topbar" aria-label="CoreBlow preview header">
      <nav class="nav-links" aria-label="CoreBlow sections">
        <a href="#agents">Agents</a>
        <a href="#plugins">Plugins</a>
        <a href="#gateway">Gateway</a>
        <a class="nav-action" href="https://github.com/coreblow/coreblow">GitHub</a>
      </nav>
    </header>

    <header class="hero" aria-labelledby="hero-title">
      <div class="uploaded-mascot" aria-hidden="true">
        ${MASCOT_SVG}
      </div>
      <h1 class="title" id="hero-title">
        <span class="title-main">CoreBlow</span>
      </h1>
      <p class="tagline" id="tagline">One sovereign brain. Every surface.</p>
      <p class="description">
        Clears your queue, sends messages, runs tools, and remembers your workflows.<br />
        All from the chat surfaces and local systems you already use.
      </p>
    </header>

    <section class="browser-preview" aria-label="CoreBlow browser preview">
      <div class="browser-bar">
        <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="omnibox">
          <span>coreblow.local</span>
          <span>/agent/run</span>
        </div>
        <div class="browser-icons" aria-hidden="true"><span></span><span></span><span></span></div>
      </div>
      <div class="browser-canvas">
        <div class="conversation-pane">
          <div class="chat-row">
            <div class="chat-avatar" aria-hidden="true"></div>
            <div class="chat-bubble">Check what needs attention and draft the next replies.</div>
          </div>
          <div class="chat-row alt">
            <div class="chat-bubble">Inbox scanned. Three replies drafted, calendar conflict found, plugin hook ready.</div>
          </div>
        </div>
        <div class="workflow-pane">
          <div class="chrome-ring" aria-hidden="true"></div>
          <div class="workflow-title">Active workflow</div>
          <div class="workflow-step"><span class="step-dot"></span><span>Read messages</span></div>
          <div class="workflow-step"><span class="step-dot"></span><span>Recall memory</span></div>
          <div class="workflow-step"><span class="step-dot"></span><span>Run plugins</span></div>
          <div class="workflow-step"><span class="step-dot"></span><span>Ask before send</span></div>
        </div>
      </div>
    </section>

    <section class="teaser" aria-label="CoreBlow capabilities">
      <article class="teaser-card" id="agents">
        <div class="teaser-label">Agents</div>
        <div class="teaser-text">Isolated agent runtimes, memory, and tool execution built for self-hosted control.</div>
      </article>
      <article class="teaser-card" id="plugins">
        <div class="teaser-label">Plugins</div>
        <div class="teaser-text">Registries, hooks, and third-party extension points from day one.</div>
      </article>
      <article class="teaser-card" id="gateway">
        <div class="teaser-label">Gateway</div>
        <div class="teaser-text">HTTP and WebSocket surfaces for chat apps, services, and local automation.</div>
      </article>
    </section>

    <footer class="footer">&copy; 2026 CoreBlow. Built for people who want their assistant under their own control.</footer>
  </main>
</body>
</html>`;

const coreHubKinds = ["all", "skill", "plugin", "provider", "channel"];

const coreHubKindCounts = COREHUB_CATALOG.reduce(
  (counts, entry) => {
    counts.all += 1;
    counts[entry.kind] = (counts[entry.kind] ?? 0) + 1;
    return counts;
  },
  { all: 0, skill: 0, plugin: 0, provider: 0, channel: 0 },
);

const coreHubPublisherCount = listCoreHubPublishers().length;
const coreHubVersionCount = COREHUB_CATALOG.reduce(
  (count, entry) => count + (Array.isArray(entry.versions) && entry.versions.length > 0 ? entry.versions.length : 1),
  0,
);
const coreHubDownloadableCount = COREHUB_CATALOG.filter((entry) =>
  (Array.isArray(entry.versions) ? entry.versions : []).some((version) => version.artifact?.downloadEnabled),
).length;
const coreHubVerifiedCount = COREHUB_CATALOG.filter((entry) => entry.review?.state === "verified").length;

const coreHubFilterHtml = coreHubKinds.map((kind) => {
  const active = kind === "all" ? " active" : "";
  const count = coreHubKindCounts[kind] ?? 0;
  return `<button class="filter-button${active}" type="button" data-filter="${kind}" aria-pressed="${kind === "all"}">${capitalize(kind)} <span>${count}</span></button>`;
}).join("");

function getCoreHubAction(entry, downloadEnabled) {
  const id = String(entry?.id ?? "");
  if (downloadEnabled === true) {
    return {
      label: "Install",
      badge: "installable",
      command: `corehub install ${id} --registry https://coreblow.com/corehub`,
    };
  }
  if (entry?.kind === "skill") {
    return {
      label: "Bundled",
      badge: "bundled",
      command: `coreblow skills info ${id}`,
    };
  }
  const slug = id.startsWith("@coreblow/") ? id.slice("@coreblow/".length) : id;
  return {
    label: "Enable",
    badge: "bundled",
    command: `coreblow plugins enable ${slug}`,
  };
}

const coreHubEntriesHtml = COREHUB_CATALOG.map((entry) => {
  const tags = Array.isArray(entry.tags) ? entry.tags : [];
  const capabilities = Array.isArray(entry.capabilities) ? entry.capabilities : [];
  const platforms = Array.isArray(entry.coreblow?.platforms) ? entry.coreblow.platforms : [];
  const sourceUrl = getCoreHubSourceUrl(entry);
  const homepageUrl = entry.homepage ?? sourceUrl;
  const reviewState = entry.review?.state ?? "review";
  const minVersion = entry.coreblow?.minCoreblowVersion ?? "not declared";
  const publisher = entry.publisher?.displayName ?? entry.publisher?.handle ?? "unknown";
  const latestVersion = normalizeCoreHubVersion(entry);
  const action = getCoreHubAction(entry, latestVersion?.artifact?.downloadEnabled === true);
  const searchText = [
    entry.id,
    entry.kind,
    entry.name,
    entry.summary,
    tags.join(" "),
    capabilities.join(" "),
    platforms.join(" "),
    reviewState,
  ].join(" ").toLowerCase();

  return `<article class="entry-card" data-kind="${escapeAttr(entry.kind)}" data-search="${escapeAttr(searchText)}">
    <div class="entry-card-head">
      <span class="kind ${escapeAttr(entry.kind)}">${escapeHtml(entry.kind)}</span>
      <span class="review">${escapeHtml(reviewState)}</span>
    </div>
    <h3>${escapeHtml(entry.name)}</h3>
    <p class="entry-summary">${escapeHtml(entry.summary)}</p>
    <code class="install-command">${escapeHtml(action.command)}</code>
    <dl class="entry-meta">
      <div><dt>Version</dt><dd>${escapeHtml(latestVersion?.version ?? entry.version ?? "unversioned")}</dd></div>
      <div><dt>Publisher</dt><dd>${escapeHtml(publisher)}</dd></div>
      <div><dt>CoreBlow</dt><dd>${escapeHtml(minVersion)}</dd></div>
      <div><dt>Platforms</dt><dd>${escapeHtml(platforms.length ? platforms.join(", ") : "not declared")}</dd></div>
    </dl>
    <div class="tag-list" aria-label="${escapeAttr(entry.name)} tags">
      ${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
    </div>
    <div class="capability-list" aria-label="${escapeAttr(entry.name)} capabilities">
      ${capabilities.map((capability) => `<span>${escapeHtml(capability)}</span>`).join("")}
    </div>
    <div class="entry-links">
      ${homepageUrl ? `<a href="${escapeAttr(homepageUrl)}">Homepage</a>` : ""}
      ${sourceUrl ? `<a href="${escapeAttr(sourceUrl)}">Source</a>` : ""}
    </div>
  </article>`;
}).join("");

const coreHubSkills = COREHUB_CATALOG.filter((entry) => entry.kind === "skill");
const coreHubPlugins = COREHUB_CATALOG.filter((entry) => entry.kind === "plugin");
const coreHubProviders = COREHUB_CATALOG.filter((entry) => entry.kind === "provider");
const coreHubChannels = COREHUB_CATALOG.filter((entry) => entry.kind === "channel");

function pickBalancedFeatured(groups, perGroup = 2) {
  const picked = [];
  const seen = new Set();
  for (let round = 0; round < perGroup; round += 1) {
    for (const group of groups) {
      const candidate = group[round];
      if (candidate && !seen.has(candidate.id)) {
        seen.add(candidate.id);
        picked.push(candidate);
      }
    }
  }
  return picked;
}

const coreHubFeaturedSource = pickBalancedFeatured(
  [coreHubSkills, coreHubPlugins, coreHubProviders, coreHubChannels],
  2,
);

const coreHubDirectoryData = COREHUB_CATALOG.map((entry) => {
  const latestVersion = normalizeCoreHubVersion(entry);
  return {
    id: entry.id,
    kind: entry.kind,
    name: entry.name,
    summary: entry.summary,
    publisher: entry.publisher?.displayName ?? entry.publisher?.handle ?? "CoreBlow",
    version: latestVersion?.version ?? entry.version ?? "1.0.0",
    review: entry.review?.state ?? "verified",
    downloadEnabled: latestVersion?.artifact?.downloadEnabled === true,
    tags: Array.isArray(entry.tags) ? entry.tags : [],
    capabilities: Array.isArray(entry.capabilities) ? entry.capabilities : [],
  };
});

const coreHubDirectoryJson = JSON.stringify(coreHubDirectoryData).replace(/</g, "\\u003c");
const coreHubInitialDirectoryHtml = COREHUB_CATALOG.slice(0, 24)
  .map((entry) => renderCoreHubFeatureCard(entry, { compact: true }))
  .join("");

const coreHubPublisherMap = new Map();
for (const entry of COREHUB_CATALOG) {
  const handle = entry.publisher?.handle ?? "coreblow";
  const displayName = entry.publisher?.displayName ?? handle;
  const current = coreHubPublisherMap.get(handle) ?? {
    handle,
    displayName,
    count: 0,
    kinds: new Set(),
  };
  current.count += 1;
  if (entry.kind) current.kinds.add(entry.kind);
  coreHubPublisherMap.set(handle, current);
}

const coreHubPublishersHtml = [...coreHubPublisherMap.values()]
  .sort((a, b) => b.count - a.count || a.handle.localeCompare(b.handle))
  .map((pub) => {
    const kindsLabel = [...pub.kinds].map((k) => capitalize(k)).join(" · ");
    return `<article class="featured-card compact publisher-card">
      <div class="featured-card-main">
        <div class="publisher-head">
          <span class="publisher-avatar" aria-hidden="true">${escapeHtml(pub.displayName.slice(0, 2).toUpperCase())}</span>
          <div>
            <h3>${escapeHtml(pub.displayName)}</h3>
            <p class="featured-byline">@${escapeHtml(pub.handle)}</p>
          </div>
        </div>
        <p class="featured-summary">${escapeHtml(`${pub.count} verified ${pub.count === 1 ? "package" : "packages"} across ${kindsLabel || "CoreHub"}.`)}</p>
      </div>
      <div class="featured-card-foot">
        <span class="featured-stat">Verified publisher</span>
        <button class="featured-install" type="button" data-filter-publisher="${escapeAttr(pub.displayName)}">View packages</button>
      </div>
    </article>`;
  })
  .join("");

function renderCoreHubFeatureCard(entry, options = {}) {
  const publisher = entry.publisher?.displayName ?? entry.publisher?.handle ?? "unknown";
  const latestVersion = normalizeCoreHubVersion(entry);
  const artifact = latestVersion?.artifact;
  const downloadEnabled = artifact?.downloadEnabled === true;
  const action = getCoreHubAction(entry, downloadEnabled);
  const classes = ["featured-card", options.compact ? "compact" : ""].filter(Boolean).join(" ");

  return `<article class="${classes}">
      <div class="featured-card-main">
        <h3>${escapeHtml(entry.name)}</h3>
        <p class="featured-byline">by ${escapeHtml(publisher)}</p>
        ${options.showKind === false ? "" : `<span class="featured-kind">${escapeHtml(capitalize(entry.kind))}</span>`}
        <p class="featured-summary">${escapeHtml(entry.summary)}</p>
      </div>
      <div class="featured-card-foot">
        <span class="featured-stat">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/></svg>
          ${escapeHtml(entry.review?.state ?? "review")}
        </span>
        <span class="featured-stat">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>
          ${escapeHtml(action.badge)}
        </span>
        <button class="featured-install" type="button" title="${escapeAttr(action.command)}">
          ${downloadEnabled ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>' : ""}
          ${escapeHtml(action.label)}
        </button>
      </div>
    </article>`;
}

const coreHubFeaturedHtml = coreHubFeaturedSource
  .slice(0, 8)
  .map((entry) => renderCoreHubFeatureCard(entry))
  .join("");
const coreHubPluginFeaturedHtml = (coreHubPlugins.length ? coreHubPlugins : COREHUB_CATALOG)
  .slice(0, 6)
  .map((entry) => renderCoreHubFeatureCard(entry, { compact: true, showKind: false }))
  .join("");

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

function capitalize(value) {
  const text = String(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function getCoreHubSourceUrl(entry) {
  if (typeof entry.source === "string") return entry.source;
  if (entry.source && typeof entry.source.url === "string") return entry.source.url;
  return "";
}

function normalizeCoreHubEntry(entry, options = {}) {
  const sourceUrl = getCoreHubSourceUrl(entry);
  const record = {
    id: entry.id,
    kind: entry.kind,
    name: entry.name,
    summary: entry.summary,
    source: sourceUrl,
    homepage: entry.homepage ?? sourceUrl,
    version: entry.version ?? null,
    tags: Array.isArray(entry.tags) ? entry.tags : [],
    capabilities: Array.isArray(entry.capabilities) ? entry.capabilities : [],
    publisher: entry.publisher ?? null,
    versions: Array.isArray(entry.versions) ? entry.versions : [],
    review: entry.review ?? null,
    coreblow: entry.coreblow ?? null,
    links: {
      self: `/corehub/api/v1/entries/${encodeURIComponent(entry.id)}`,
      package: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}`,
      versions: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/versions`,
      files: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/files`,
      artifact: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/artifact`,
      download: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/download`,
    },
  };

  if (options.score !== undefined) {
    record.score = options.score;
  }

  return record;
}

function normalizeCoreHubPublisher(publisher) {
  if (!publisher?.handle) return null;
  const entries = COREHUB_CATALOG
    .filter((entry) => entry.publisher?.handle === publisher.handle)
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => ({
      id: entry.id,
      kind: entry.kind,
      name: entry.name,
      links: {
        entry: `/corehub/api/v1/entries/${encodeURIComponent(entry.id)}`,
        package: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}`,
      },
    }));

  return {
    handle: publisher.handle,
    displayName: publisher.displayName,
    url: publisher.url,
    verified: Boolean(publisher.verified),
    contact: publisher.contact ?? null,
    entries,
    links: {
      self: `/corehub/api/v1/publishers/${encodeURIComponent(publisher.handle)}`,
    },
  };
}

function listCoreHubPublishers() {
  const publishers = new Map();
  for (const entry of COREHUB_CATALOG) {
    const publisher = entry.publisher;
    if (!publisher?.handle || publishers.has(publisher.handle)) continue;
    publishers.set(publisher.handle, normalizeCoreHubPublisher(publisher));
  }
  return [...publishers.values()].filter(Boolean).sort((a, b) => a.handle.localeCompare(b.handle));
}

function findCoreHubPublisher(handle) {
  return listCoreHubPublishers().find((publisher) => publisher.handle === handle) ?? null;
}

function listCoreHubEntries(options = {}) {
  const kind = options.kind;
  return COREHUB_CATALOG
    .filter((entry) => !kind || entry.kind === kind)
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => normalizeCoreHubEntry(entry));
}

function findCoreHubEntry(id) {
  const entry = COREHUB_CATALOG.find((item) => item.id === id);
  return entry ? normalizeCoreHubEntry(entry) : null;
}

function searchCoreHubEntries(query, options = {}) {
  const terms = tokenizeCoreHubQuery(query);
  const kind = options.kind;
  const limit = parseCoreHubLimit(options.limit);
  if (terms.length === 0) return [];

  return COREHUB_CATALOG
    .filter((entry) => !kind || entry.kind === kind)
    .map((entry) => ({ entry, score: scoreCoreHubEntry(entry, terms) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id))
    .slice(0, limit)
    .map((result) => normalizeCoreHubEntry(result.entry, { score: result.score }));
}

function tokenizeCoreHubQuery(query) {
  return String(query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function scoreCoreHubEntry(entry, terms) {
  const searchable = [
    entry.id,
    entry.kind,
    entry.name,
    entry.summary,
    ...(Array.isArray(entry.tags) ? entry.tags : []),
    ...(Array.isArray(entry.capabilities) ? entry.capabilities : []),
    ...(Array.isArray(entry.coreblow?.platforms) ? entry.coreblow.platforms : []),
    entry.publisher?.handle,
    entry.publisher?.displayName,
    entry.review?.state,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  let score = 0;
  for (const term of terms) {
    if (entry.id === term) score += 10;
    if (entry.kind === term) score += 5;
    if (searchable.includes(term)) score += 2;
  }
  return score;
}

function parseCoreHubLimit(value) {
  const parsed = Number.parseInt(String(value ?? "25"), 10);
  if (!Number.isInteger(parsed) || parsed < 1) return 25;
  return Math.min(parsed, 100);
}

function coreHubJson(data, options = {}) {
  const body = {
    apiVersion: "v1",
    data,
    meta: {
      count: Array.isArray(data) ? data.length : data === null ? 0 : 1,
      ...options.meta,
    },
  };

  return new Response(JSON.stringify(body, null, 2), {
    status: options.status ?? 200,
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
      "Cache-Control": options.cacheControl ?? "public, max-age=300",
    },
  });
}

function coreHubNotFound(message) {
  return coreHubJson(
    { error: "not_found", message },
    { status: 404, cacheControl: "public, max-age=60", meta: { count: 0 } },
  );
}

function coreHubNotImplemented(data, meta = {}) {
  return coreHubJson(
    {
      error: "not_implemented",
      message: "CoreHub file downloads require storage-backed artifacts and download policy enforcement.",
      ...data,
    },
    { status: 501, cacheControl: "public, max-age=60", meta: { count: 0, ...meta } },
  );
}

function coreHubForbidden(data, meta = {}) {
  return coreHubJson(
    {
      error: "download_forbidden",
      ...data,
    },
    { status: 403, cacheControl: "no-store", meta: { count: 0, ...meta } },
  );
}

function normalizeCoreHubVersion(entry) {
  return listCoreHubVersions(entry)[0] ?? null;
}

function listCoreHubVersions(entry) {
  const versions = Array.isArray(entry.versions) && entry.versions.length > 0
    ? entry.versions
    : [
        {
          version: entry.version ?? null,
          tag: "latest",
          publishedAt: null,
          publisher: entry.publisher ? { handle: entry.publisher.handle } : null,
          status: "metadata-only",
          artifact: null,
        },
      ];

  return versions.map((version) => ({
    id: entry.id,
    version: version.version,
    tag: version.tag,
    publishedAt: version.publishedAt,
    publisher: version.publisher ?? null,
    status: version.status,
    artifact: version.artifact ?? null,
    review: entry.review,
    source: entry.source,
    links: {
      files: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/files?version=${encodeURIComponent(version.version ?? "")}`,
      artifact: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/artifact?version=${encodeURIComponent(version.version ?? "")}`,
      download: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/download?version=${encodeURIComponent(version.version ?? "")}`,
    },
  }));
}

function normalizeCoreHubFileList(entry, options = {}) {
  const versionRecord = findCoreHubVersion(entry, options.version);
  const artifact = versionRecord?.artifact ?? null;
  return {
    package: {
      id: entry.id,
      kind: entry.kind,
      name: entry.name,
    },
    version: versionRecord?.version ?? null,
    publisher: versionRecord?.publisher ?? null,
    files: artifact?.files ?? [],
    artifact,
    links: {
      package: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}`,
      versions: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/versions`,
      download: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/download`,
    },
  };
}

function normalizeCoreHubArtifact(entry, options = {}) {
  const versionRecord = findCoreHubVersion(entry, options.version);
  const artifact = versionRecord?.artifact ?? null;
  return {
    package: {
      id: entry.id,
      kind: entry.kind,
      name: entry.name,
    },
    version: versionRecord?.version ?? null,
    publisher: versionRecord?.publisher ?? null,
    artifact,
    files: artifact?.files ?? [],
    download: {
      available: Boolean(artifact?.downloadEnabled),
      reason: artifact?.downloadEnabled
        ? null
        : "CoreHub artifact manifests are available, but binary downloads are not enabled yet.",
      storage: artifact?.storage ?? null,
    },
    links: {
      package: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}`,
      files: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/files`,
      download: `/corehub/api/v1/packages/${encodeURIComponent(entry.id)}/download`,
    },
  };
}

function readCoreHubVersion(url, entry) {
  const requested = url.searchParams.get("version")?.trim() || url.searchParams.get("tag")?.trim();
  return findCoreHubVersion(entry, requested)?.version ?? null;
}

function findCoreHubVersion(entry, requested) {
  const versions = listCoreHubVersions(entry);
  const target = requested?.trim();
  if (!target || target === "latest") {
    return versions.find((version) => version.tag === "latest") ?? versions[0] ?? null;
  }
  return versions.find((version) => version.version === target || version.tag === target) ?? null;
}

async function signCoreHubDownloadUrl(entry, versionRecord, env) {
  const artifact = versionRecord?.artifact;
  const storageUrl = artifact?.storage?.url;
  if (!storageUrl) return null;

  const expires = Math.floor(Date.now() / 1000) + 300;
  const payload = [
    entry.id,
    versionRecord.version,
    artifact.sha256,
    artifact.storage.key,
    expires,
  ].join(":");
  const keyText = env?.COREHUB_DOWNLOAD_SIGNING_KEY ?? artifact.sha256;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(keyText),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signatureBytes = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  const signature = [...new Uint8Array(signatureBytes)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  const signedUrl = new URL(storageUrl);
  signedUrl.searchParams.set("corehub_expires", String(expires));
  signedUrl.searchParams.set("corehub_signature", signature);
  return {
    url: signedUrl.toString(),
    expires,
    signature,
    signaturePayload: payload,
  };
}

async function coreHubDownloadResponse(url, entry, version, env) {
  const versionRecord = findCoreHubVersion(entry, version);
  const artifact = versionRecord?.artifact ?? null;
  const packageInfo = {
    id: entry.id,
    kind: entry.kind,
    name: entry.name,
  };
  const data = {
    package: packageInfo,
    version,
    publisher: versionRecord?.publisher ?? null,
    artifact,
  };

  if (!artifact) {
    return coreHubNotImplemented(
      { ...data, message: "CoreHub package version does not have an artifact manifest." },
      { package: entry.id, version },
    );
  }

  if (versionRecord.status !== "available" || !artifact.downloadEnabled) {
    return coreHubForbidden(
      {
        ...data,
        message: "CoreHub artifact downloads are not enabled for this version.",
        download: { available: false, reason: versionRecord.status },
      },
      { package: entry.id, version },
    );
  }

  const signed = await signCoreHubDownloadUrl(entry, versionRecord, env);
  if (!signed) {
    return coreHubNotImplemented(
      { ...data, message: "CoreHub artifact is available but has no storage URL." },
      { package: entry.id, version },
    );
  }

  const download = {
    available: true,
    redirect: true,
    url: signed.url,
    expires: signed.expires,
    signature: signed.signature,
  };
  if (url.searchParams.get("redirect") === "false") {
    return coreHubJson({ ...data, download }, {
      cacheControl: "no-store",
      meta: { package: entry.id, version },
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: signed.url,
      "Cache-Control": "no-store",
      "X-CoreHub-Package": entry.id,
      "X-CoreHub-Version": version,
      "X-CoreHub-Artifact-Sha256": artifact.sha256,
      "X-CoreHub-Download-Expires": String(signed.expires),
      "X-CoreHub-Download-Signature": signed.signature,
    },
  });
}

async function handleCoreHubApi(url, env) {
  const path = url.pathname.replace(/\/+$/, "");
  const apiRoot = "/corehub/api/v1";

  if (path === apiRoot) {
    return coreHubJson({
      name: "CoreHub Registry API",
      registry: "https://coreblow.com/corehub",
      catalog: "/corehub/api/v1/catalog",
      entries: "/corehub/api/v1/entries",
      search: "/corehub/api/v1/search?q=plugin",
      packages: "/corehub/api/v1/packages",
      publishers: "/corehub/api/v1/publishers",
      files: "/corehub/api/v1/packages/plugin-lab/files",
      artifact: "/corehub/api/v1/packages/plugin-lab/artifact",
      download: "/corehub/api/v1/packages/plugin-lab/download",
    });
  }

  if (path === `${apiRoot}/catalog` || path === `${apiRoot}/entries`) {
    const kind = url.searchParams.get("kind") || undefined;
    const entries = listCoreHubEntries({ kind });
    return coreHubJson(entries, { meta: { kind: kind ?? "all" } });
  }

  if (path === `${apiRoot}/search` || path === `${apiRoot}/packages/search`) {
    const query = url.searchParams.get("q") ?? "";
    const kind = url.searchParams.get("kind") || undefined;
    const results = searchCoreHubEntries(query, {
      kind,
      limit: url.searchParams.get("limit"),
    });
    return coreHubJson(results, { meta: { query, kind: kind ?? "all" } });
  }

  if (path === `${apiRoot}/packages`) {
    const family = url.searchParams.get("family");
    const kind = family === "skill" ? "skill" : url.searchParams.get("kind") || undefined;
    const entries = listCoreHubEntries({ kind });
    return coreHubJson(entries, { meta: { kind: kind ?? "all" } });
  }

  if (path === `${apiRoot}/publishers`) {
    return coreHubJson(listCoreHubPublishers());
  }

  const publisherMatch = path.match(/^\/corehub\/api\/v1\/publishers\/([^/]+)$/);
  if (publisherMatch) {
    const handle = decodeURIComponent(publisherMatch[1]);
    const publisher = findCoreHubPublisher(handle);
    return publisher ? coreHubJson(publisher) : coreHubNotFound(`CoreHub publisher not found: ${handle}`);
  }

  const entryMatch = path.match(/^\/corehub\/api\/v1\/entries\/([^/]+)$/);
  if (entryMatch) {
    const id = decodeURIComponent(entryMatch[1]);
    const entry = findCoreHubEntry(id);
    return entry ? coreHubJson(entry) : coreHubNotFound(`CoreHub entry not found: ${id}`);
  }

  const packageMatch = path.match(/^\/corehub\/api\/v1\/packages\/([^/]+)$/);
  if (packageMatch) {
    const id = decodeURIComponent(packageMatch[1]);
    const entry = findCoreHubEntry(id);
    return entry ? coreHubJson(entry) : coreHubNotFound(`CoreHub package not found: ${id}`);
  }

  const packageVersionsMatch = path.match(/^\/corehub\/api\/v1\/packages\/([^/]+)\/versions$/);
  if (packageVersionsMatch) {
    const id = decodeURIComponent(packageVersionsMatch[1]);
    const entry = findCoreHubEntry(id);
    if (!entry) return coreHubNotFound(`CoreHub package not found: ${id}`);
    return coreHubJson(listCoreHubVersions(entry));
  }

  const packageFilesMatch = path.match(/^\/corehub\/api\/v1\/packages\/([^/]+)\/files$/);
  if (packageFilesMatch) {
    const id = decodeURIComponent(packageFilesMatch[1]);
    const entry = findCoreHubEntry(id);
    if (!entry) return coreHubNotFound(`CoreHub package not found: ${id}`);
    const version = readCoreHubVersion(url, entry);
    if (!version) return coreHubNotFound(`CoreHub package version not found: ${id}`);
    return coreHubJson(normalizeCoreHubFileList(entry, { version }), {
      meta: { package: id, version, filesAvailable: false },
    });
  }

  const packageArtifactMatch = path.match(/^\/corehub\/api\/v1\/packages\/([^/]+)\/artifact$/);
  if (packageArtifactMatch) {
    const id = decodeURIComponent(packageArtifactMatch[1]);
    const entry = findCoreHubEntry(id);
    if (!entry) return coreHubNotFound(`CoreHub package not found: ${id}`);
    const version = readCoreHubVersion(url, entry);
    if (!version) return coreHubNotFound(`CoreHub package version not found: ${id}`);
    return coreHubJson(normalizeCoreHubArtifact(entry, { version }), {
      meta: { package: id, version, artifactAvailable: false },
    });
  }

  const packageDownloadMatch = path.match(/^\/corehub\/api\/v1\/packages\/([^/]+)\/download$/);
  if (packageDownloadMatch) {
    const id = decodeURIComponent(packageDownloadMatch[1]);
    const entry = findCoreHubEntry(id);
    if (!entry) return coreHubNotFound(`CoreHub package not found: ${id}`);
    const version = readCoreHubVersion(url, entry);
    if (!version) return coreHubNotFound(`CoreHub package version not found: ${id}`);
    return coreHubDownloadResponse(url, entry, version, env);
  }

  if (path === `${apiRoot}/download`) {
    const id = url.searchParams.get("id")?.trim() || url.searchParams.get("package")?.trim();
    if (!id) {
      return coreHubJson(
        { error: "validation_error", message: "Missing id or package query parameter." },
        { status: 400, cacheControl: "public, max-age=60", meta: { count: 0 } },
      );
    }
    const entry = findCoreHubEntry(id);
    if (!entry) return coreHubNotFound(`CoreHub package not found: ${id}`);
    const version = readCoreHubVersion(url, entry);
    if (!version) return coreHubNotFound(`CoreHub package version not found: ${id}`);
    return coreHubDownloadResponse(url, entry, version, env);
  }

  return coreHubNotFound(`CoreHub API route not found: ${url.pathname}`);
}

const COREHUB_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CoreHub | CoreBlow Skill and Plugin Directory</title>
  <meta name="description" content="CoreHub is the CoreBlow directory for skills, plugins, providers, channels, review metadata, and compatibility information." />
  <style>
    *, *::before, *::after { box-sizing: border-box; }

    :root {
      color-scheme: light dark;
      --bg: #fbfaf6;
      --surface: #ffffff;
      --surface-soft: #f3efe7;
      --text: #1b1d1f;
      --muted: #686f77;
      --line: #ded8ce;
      --accent: #dd3f2f;
      --accent-dark: #8f241b;
      --green: #1d7a52;
      --blue: #2563eb;
      --yellow: #b7791f;
      --shadow: 0 22px 60px rgba(51, 43, 34, 0.1);
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      min-height: 100vh;
      background:
        linear-gradient(90deg, rgba(27,29,31,0.035) 1px, transparent 1px),
        linear-gradient(rgba(27,29,31,0.035) 1px, transparent 1px),
        var(--bg);
      background-size: 38px 38px;
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .shell {
      width: min(1180px, calc(100% - 36px));
      margin: 0 auto;
    }

    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 76px;
      gap: 18px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 850;
    }

    .mark {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 6px;
      background: var(--text);
      color: #fff;
      font-size: 13px;
      letter-spacing: 0;
    }

    .nav {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--muted);
      font-size: 14px;
      font-weight: 750;
    }

    .nav a {
      min-height: 36px;
      display: inline-flex;
      align-items: center;
      border-radius: 999px;
      padding: 0 12px;
    }

    .nav a:hover,
    .nav a:focus-visible {
      background: rgba(255,255,255,0.72);
      color: var(--text);
    }

    .hero {
      min-height: min(760px, calc(84svh - 76px));
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 28px 0 46px;
    }

    .eyebrow {
      margin: 0 0 20px;
      color: var(--accent-dark);
      font-size: 13px;
      font-weight: 850;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    h1 {
      margin: 0;
      max-width: 980px;
      font-size: clamp(58px, 10vw, 132px);
      line-height: 0.86;
      letter-spacing: 0;
      font-weight: 950;
    }

    .lead {
      margin: 24px 0 0;
      max-width: 760px;
      color: var(--muted);
      font-size: clamp(18px, 2vw, 23px);
      line-height: 1.55;
      font-weight: 600;
    }

    .search-panel {
      width: min(940px, 100%);
      margin-top: 32px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: rgba(255,255,255,0.88);
      box-shadow: var(--shadow);
      overflow: hidden;
    }

    .search-row {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 12px;
      padding: 12px;
    }

    .search-box {
      width: 100%;
      min-width: 0;
      min-height: 58px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--text);
      font: inherit;
      font-size: 18px;
      font-weight: 750;
      padding: 0 16px;
    }

    .search-box:focus {
      outline: 2px solid rgba(221, 63, 47, 0.22);
      background: #fff;
    }

    .search-button {
      min-height: 48px;
      border: 0;
      border-radius: 6px;
      background: var(--text);
      color: #fff;
      padding: 0 22px;
      font: inherit;
      font-weight: 850;
    }

    .prompt-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 0 12px 12px;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 32px;
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid var(--line);
      background: var(--surface-soft);
      color: #4c5560;
      font-size: 13px;
      font-weight: 750;
      cursor: pointer;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      width: min(940px, 100%);
      margin-top: 26px;
    }

    .stat {
      border: 1px solid var(--line);
      border-radius: 8px;
      background: rgba(255,255,255,0.72);
      padding: 16px;
    }

    .stat strong {
      display: block;
      font-size: clamp(28px, 4vw, 44px);
      line-height: 1;
      font-weight: 950;
    }

    .stat span {
      display: block;
      margin-top: 8px;
      color: var(--muted);
      font-size: 13px;
      font-weight: 800;
      text-transform: uppercase;
    }

    .quick-links {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
      margin: 10px 0 34px;
    }

    .quick-group {
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      padding: 18px;
    }

    .quick-group h2 {
      margin: 0 0 14px;
      font-size: 16px;
    }

    .quick-group a {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 34px;
      border-top: 1px solid var(--line);
      color: var(--muted);
      font-size: 13px;
      font-weight: 750;
    }

    .quick-group a:first-of-type {
      border-top: 0;
    }

    .section {
      padding: 36px 0;
    }

    .section-head {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 24px;
      margin-bottom: 22px;
    }

    .section h2 {
      margin: 0;
      font-size: clamp(28px, 4vw, 42px);
      letter-spacing: 0;
    }

    .section-intro {
      max-width: 640px;
      margin: 8px 0 0;
      color: var(--muted);
      line-height: 1.6;
      font-weight: 600;
    }

    .filter-group {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 8px;
    }

    .filter-button {
      min-height: 38px;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: var(--surface);
      color: var(--muted);
      font: inherit;
      font-size: 13px;
      font-weight: 800;
      padding: 0 12px;
      cursor: pointer;
    }

    .filter-button span {
      color: #334155;
      margin-left: 4px;
    }

    .filter-button.active {
      border-color: var(--text);
      background: var(--text);
      color: #fff;
    }

    .filter-button.active span {
      color: #fff;
    }

    .directory-status {
      margin: 0 0 14px;
      color: var(--muted);
      font-size: 13px;
      font-weight: 800;
    }

    .entry-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }

    .entry-card {
      display: flex;
      flex-direction: column;
      min-height: 408px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: rgba(255,255,255,0.92);
      padding: 18px;
      box-shadow: 0 10px 30px rgba(51, 43, 34, 0.06);
    }

    .entry-card[hidden] {
      display: none;
    }

    .entry-card-head {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      align-items: center;
      margin-bottom: 16px;
    }

    .kind {
      width: fit-content;
      height: 28px;
      padding: 0 10px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      background: #eaf2ff;
      color: #1d4ed8;
      font-size: 12px;
      font-weight: 850;
      text-transform: lowercase;
    }

    .kind.plugin {
      background: #e6f6ed;
      color: var(--green);
    }

    .entry-card h3 {
      margin: 0;
      font-size: 20px;
      line-height: 1.2;
    }

    .entry-summary {
      margin: 11px 0 0;
      color: var(--muted);
      line-height: 1.55;
      font-size: 14px;
    }

    .review {
      color: var(--accent-dark);
      font-size: 12px;
      font-weight: 850;
      text-transform: uppercase;
    }

    .install-command {
      display: block;
      margin-top: 16px;
      border: 1px solid var(--line);
      border-radius: 6px;
      background: #1b1d1f;
      color: #f8fafc;
      padding: 12px;
      font: 12px/1.45 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      overflow-wrap: anywhere;
    }

    .entry-meta {
      display: grid;
      gap: 8px;
      margin: 18px 0 0;
      padding: 0;
    }

    .entry-meta div {
      display: grid;
      grid-template-columns: 82px minmax(0, 1fr);
      gap: 10px;
    }

    .entry-meta dt {
      color: var(--muted);
      font-size: 12px;
      font-weight: 850;
      text-transform: uppercase;
    }

    .entry-meta dd {
      margin: 0;
      color: var(--text);
      font-size: 13px;
      overflow-wrap: anywhere;
    }

    .tag-list,
    .capability-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 16px;
    }

    .tag-list span,
    .capability-list span {
      display: inline-flex;
      align-items: center;
      min-height: 26px;
      border-radius: 999px;
      padding: 0 9px;
      font-size: 12px;
      font-weight: 800;
    }

    .tag-list span {
      background: var(--surface-soft);
      color: #4c5560;
    }

    .capability-list span {
      background: #e6f6ed;
      color: var(--green);
    }

    .entry-links {
      display: flex;
      gap: 12px;
      margin-top: auto;
      padding-top: 18px;
      font-size: 13px;
      font-weight: 850;
    }

    .entry-links a {
      color: var(--blue);
    }

    .empty-state {
      margin-top: 18px;
      border: 1px dashed var(--line);
      border-radius: 8px;
      background: var(--surface);
      color: var(--muted);
      padding: 22px;
    }

    .surface-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-top: 20px;
    }

    .tile {
      min-height: 170px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      padding: 22px;
    }

    .tile h3 {
      margin: 0;
      font-size: 18px;
    }

    .tile p {
      margin: 12px 0 0;
      color: var(--muted);
      line-height: 1.55;
    }

    .footer {
      margin-top: 34px;
      padding: 26px 0 34px;
      border-top: 1px solid var(--line);
      color: var(--muted);
      font-size: 13px;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #101112;
        --surface: #181a1d;
        --surface-soft: #22252a;
        --text: #f4f1eb;
        --muted: #a7adb5;
        --line: #30343a;
        --accent: #ff6b57;
        --accent-dark: #ff947f;
        --green: #62d18f;
        --blue: #8db4ff;
        --yellow: #ffd37a;
        --shadow: 0 22px 60px rgba(0, 0, 0, 0.28);
      }

      body {
        background:
          linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px),
          linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
          var(--bg);
        background-size: 38px 38px;
      }

      .search-panel,
      .stat,
      .entry-card {
        background: rgba(24,26,29,0.92);
      }

      .search-box:focus {
        background: #181a1d;
      }
    }

    @media (max-width: 860px) {
      .shell {
        width: min(320px, calc(100dvw - 36px));
        padding: 0;
      }

      .topbar {
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        padding: 16px 0;
      }

      .nav {
        flex-wrap: nowrap;
        max-width: 100%;
        overflow-x: auto;
        padding-bottom: 2px;
      }

      .hero {
        min-height: auto;
        padding: 44px 0 34px;
      }

      h1 {
        max-width: 100%;
        font-size: clamp(38px, 11vw, 44px);
        line-height: 0.92;
        overflow-wrap: break-word;
      }

      .stats,
      .quick-links,
      .surface-grid {
        grid-template-columns: 1fr;
      }

      .search-row {
        grid-template-columns: 1fr;
      }

      .search-button {
        width: 100%;
      }

      .prompt-chips {
        flex-wrap: nowrap;
        overflow-x: auto;
      }

      .section-head {
        align-items: flex-start;
        flex-direction: column;
      }

      .entry-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <a class="brand" href="/">
        <span class="mark">CB</span>
        <span>CoreBlow</span>
      </a>
      <nav class="nav" aria-label="CoreHub navigation">
        <a href="#directory">Skills</a>
        <a href="#directory">Plugins</a>
        <a href="/corehub/publisher">Publishers</a>
        <a href="https://docs.coreblow.com/corehub/quickstart">Docs</a>
        <a href="https://github.com/coreblow/corehub">GitHub</a>
      </nav>
    </header>

    <main>
      <section class="hero">
        <p class="eyebrow">Built by the CoreBlow community.</p>
        <h1>Equip. Install. Ship. Build.</h1>
        <p class="lead">
          Discover reviewed skills, plugins, providers, and channel integrations for the CoreBlow runtime.
          Every listing keeps publisher identity, review state, artifact metadata, and install commands in reach.
        </p>

        <div class="search-panel" role="search" aria-label="Search CoreHub">
          <div class="search-row">
            <input class="search-box" id="corehub-search" type="search" placeholder="Search plugins, skills, publishers, capabilities" aria-label="Search CoreHub entries" autocomplete="off" />
            <button class="search-button" type="button" id="corehub-search-button">Search</button>
          </div>
          <div class="prompt-chips" aria-label="Suggested CoreHub searches">
            <button class="chip" type="button" data-query="plugin">plugin</button>
            <button class="chip" type="button" data-query="skill">skill</button>
            <button class="chip" type="button" data-query="security">security</button>
            <button class="chip" type="button" data-query="runtime">runtime</button>
            <button class="chip" type="button" data-query="compatibility">compatibility</button>
          </div>
        </div>

        <div class="stats" aria-label="CoreHub stats">
          <div class="stat"><strong>${coreHubKindCounts.all}</strong><span>tools</span></div>
          <div class="stat"><strong>${coreHubPublisherCount}</strong><span>publishers</span></div>
          <div class="stat"><strong>${coreHubVersionCount}</strong><span>versions</span></div>
          <div class="stat"><strong>${coreHubVerifiedCount}</strong><span>verified</span></div>
        </div>
      </section>

      <section class="quick-links" aria-label="CoreHub quick links">
        <div class="quick-group">
          <h2>Browse</h2>
          <a href="#directory">Skills <span>${coreHubKindCounts.skill}</span></a>
          <a href="#directory">Plugins <span>${coreHubKindCounts.plugin}</span></a>
          <a href="/corehub/api/v1">Registry API <span>v1</span></a>
        </div>
        <div class="quick-group">
          <h2>Publish</h2>
          <a href="/corehub/publisher">Publisher Portal <span>open</span></a>
          <a href="https://docs.coreblow.com/corehub/cli">CLI Publish <span>docs</span></a>
          <a href="/corehub/catalog.json">Catalog JSON <span>raw</span></a>
        </div>
        <div class="quick-group">
          <h2>Community</h2>
          <a href="https://github.com/coreblow/corehub">GitHub <span>repo</span></a>
          <a href="https://github.com/coreblow/corehub/issues">Issues <span>triage</span></a>
          <a href="https://github.com/coreblow/corehub/security/policy">Security <span>policy</span></a>
        </div>
        <div class="quick-group">
          <h2>Platform</h2>
          <a href="/health">Website Status <span>ok</span></a>
          <a href="/corehub/api/v1/packages/plugin-lab/download?redirect=false">Signed Read <span>${coreHubDownloadableCount}</span></a>
          <a href="https://docs.coreblow.com/corehub/trust-model">Trust Model <span>docs</span></a>
        </div>
      </section>

      <section class="section" id="directory" aria-label="CoreHub directory">
        <div class="section-head">
          <div>
            <h2>Browse</h2>
            <p class="section-intro">Search the canonical CoreHub catalog. Results update locally and stay aligned with the served Registry API.</p>
          </div>
          <div class="filter-group" aria-label="Filter CoreHub entries">
            ${coreHubFilterHtml}
          </div>
        </div>
        <p class="directory-status" id="corehub-status"></p>
        <div class="entry-grid" id="corehub-entries">
          ${coreHubEntriesHtml}
        </div>
        <p class="empty-state" id="corehub-empty" hidden>No CoreHub entries match the current view.</p>
      </section>

      <section class="section" aria-label="CoreHub capabilities">
        <div class="section-head">
          <div>
            <h2>Platform</h2>
            <p class="section-intro">CoreHub keeps discovery pretty on the surface and strict underneath: publisher identity, signed downloads, compatibility metadata, and auditable APIs.</p>
          </div>
        </div>
        <div class="surface-grid">
          <article class="tile">
            <h3>Skills</h3>
            <p>Agent instruction packs with declared runtime requirements, review metadata, and deterministic fingerprints.</p>
          </article>
          <article class="tile">
            <h3>Plugins</h3>
            <p>CoreBlow extension metadata for bundled and community plugin surfaces without moving canonical source ownership.</p>
          </article>
          <article class="tile">
            <h3>Compatibility</h3>
            <p>Version, platform, provider, channel, and review state data designed for CI and future hosted APIs.</p>
          </article>
          <article class="tile">
            <h3>Downloads</h3>
            <p>Signed read metadata points clients to external artifact URLs while CoreHub remains the trust boundary.</p>
          </article>
        </div>
      </section>
    </main>

    <footer class="footer">CoreHub lives at coreblow.com/corehub and is maintained in github.com/coreblow/corehub.</footer>
  </div>
  <script>
    const searchInput = document.querySelector("#corehub-search");
    const searchButton = document.querySelector("#corehub-search-button");
    const statusNode = document.querySelector("#corehub-status");
    const emptyNode = document.querySelector("#corehub-empty");
    const cards = Array.from(document.querySelectorAll(".entry-card"));
    const buttons = Array.from(document.querySelectorAll(".filter-button"));
    const chips = Array.from(document.querySelectorAll(".chip"));
    let activeKind = "all";

    function updateDirectory() {
      const query = searchInput.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach((card) => {
        const kindMatches = activeKind === "all" || card.dataset.kind === activeKind;
        const queryMatches = !query || card.dataset.search.includes(query);
        const show = kindMatches && queryMatches;
        card.hidden = !show;
        if (show) visible += 1;
      });

      statusNode.textContent = visible === 1 ? "1 entry" : visible + " entries";
      emptyNode.hidden = visible !== 0;
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activeKind = button.dataset.filter;
        buttons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle("active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });
        updateDirectory();
      });
    });

    searchInput.addEventListener("input", updateDirectory);
    searchButton.addEventListener("click", () => document.querySelector("#directory").scrollIntoView({ block: "start" }));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        searchInput.value = chip.dataset.query || "";
        updateDirectory();
        document.querySelector("#directory").scrollIntoView({ block: "start" });
      });
    });
    updateDirectory();
  </script>
</body>
</html>`;

const COREHUB_SOVEREIGN_STORE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <title>CoreHub — CoreBlow Skills &amp; Plugins Directory</title>
  <meta name="description" content="CoreHub is the CoreBlow directory for verified skills, plugins, providers, channels, review metadata, and compatibility information." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <script>
    (() => {
      try {
        const saved = localStorage.getItem("cb-docs-theme");
        if (saved === "dark" || saved === "light") {
          document.documentElement.setAttribute("data-theme", saved);
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
          document.documentElement.setAttribute("data-theme", "dark");
        }
      } catch {}
    })();
  </script>
  <style>
    *, *::before, *::after { box-sizing: border-box; }

    :root {
      color-scheme: light;
      --bg: #FFFFFF;
      --surface: #FFFFFF;
      --surface-2: #F8F9FA;
      --surface-3: #F1F3F5;
      --header-bg: rgba(255, 255, 255, 0.92);
      --ink: #202124;
      --ink-muted: #5F6368;
      --ink-subtle: #3C4043;
      --line: #E5E7EB;
      --line-soft: rgba(32, 33, 36, 0.08);
      --line-strong: rgba(32, 33, 36, 0.20);
      --nav-hover-bg: rgba(32, 33, 36, 0.04);
      --nav-active-bg: rgba(32, 33, 36, 0.065);
      --status-green: #146C37;
      --accent: rgb(251 82 7 / 92%);
      --accent-hover: rgb(224 68 4);
      --accent-soft: rgb(251 82 7 / 9%);
      --accent-ink: #FFFFFF;
      --radius-card: 12px;
      --radius-control: 8px;
      --radius-badge: 6px;
      --shadow-sm: 0 2px 10px rgba(15, 23, 42, 0.04);
      --shadow-md: 0 8px 24px rgba(15, 23, 42, 0.08);
      --font-display: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }

    :root[data-theme="dark"] {
      color-scheme: dark;
      --bg: #0C0E10;
      --surface: #131619;
      --surface-2: #171B1F;
      --surface-3: #20262C;
      --header-bg: rgba(12, 14, 16, 0.90);
      --ink: #F1F5F9;
      --ink-muted: #94A3B8;
      --ink-subtle: #CBD5E1;
      --line: #262E37;
      --line-soft: rgba(255, 255, 255, 0.08);
      --line-strong: rgba(241, 245, 249, 0.22);
      --nav-hover-bg: rgba(241, 245, 249, 0.05);
      --nav-active-bg: rgba(241, 245, 249, 0.09);
      --status-green: #22C55E;
      --accent: rgb(251 82 7 / 92%);
      --accent-hover: rgb(255 112 46);
      --accent-soft: rgb(251 82 7 / 15%);
      --accent-ink: #FFFFFF;
      --shadow-sm: 0 2px 12px rgba(0, 0, 0, 0.25);
      --shadow-md: 0 14px 36px rgba(0, 0, 0, 0.42);
    }

    html {
      scroll-behavior: smooth;
      background: var(--bg);
      color: var(--ink);
      max-inline-size: 100%;
      overflow-x: clip;
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
    }

    body {
      margin: 0;
      min-height: 100vh;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      font-size: 15.5px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      max-inline-size: 100%;
      overflow-x: clip;
    }

    a { color: inherit; text-decoration: none; }
    button, input { font: inherit; }

    :focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .app-shell {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .container {
      width: min(1180px, calc(100% - 32px));
      margin-inline: auto;
    }

    /* Slim Single-Row Header aligned with docs.coreblow.com */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 90;
      background: var(--header-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--line-soft);
    }

    .header-inner {
      width: min(1240px, calc(100% - 32px));
      min-block-size: 56px;
      margin-inline: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .header-inner > * {
      flex-shrink: 0;
      white-space: nowrap;
    }

    .site-header.is-measuring * {
      transition: none !important;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 17px;
      letter-spacing: -0.02em;
      color: var(--ink);
    }

    .brand-mark {
      inline-size: 28px;
      block-size: 28px;
      display: grid;
      place-items: center;
    }

    .brand-tag {
      font-size: 11px;
      font-weight: 600;
      color: var(--ink-muted);
      background: var(--surface-2);
      border: 1px solid var(--line-soft);
      padding: 2px 7px;
      border-radius: var(--radius-badge);
    }

    .site-nav {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-inline-start: auto;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .menu-button,
    .theme-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-block-size: 34px;
      padding: 0 12px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 140ms ease, background-color 140ms ease;
    }

    .menu-button { anchor-name: --menu-button; }
    .menu-button:hover,
    .theme-toggle:hover { border-color: var(--line-strong); background: var(--nav-hover-bg); }

    .site-menu {
      list-style: none;
      margin: 0;
      padding: 6px;
      position: fixed;
      inset: auto;
      inset-block-start: 4rem;
      inset-block-start: anchor(--menu-button bottom);
      inset-inline-end: 1rem;
      inline-size: min(82dvw, 15rem);
      max-inline-size: calc(100dvw - 2rem);
      block-size: fit-content;
      max-block-size: calc(100dvh - 6rem);
      margin-block-start: 0.5rem;
      overflow: auto;
      border-radius: var(--radius-card);
      border: 1px solid var(--line);
      background: var(--surface);
      box-shadow: var(--shadow-md);
    }

    .site-menu a {
      display: flex;
      align-items: center;
      min-block-size: 36px;
      padding: 0 11px;
      border-radius: var(--radius-control);
      color: var(--ink-muted);
      font-size: 13.5px;
      font-weight: 500;
      transition: background-color 120ms ease, color 120ms ease;
    }

    .site-menu a:hover {
      background: var(--nav-hover-bg);
      color: var(--ink);
    }

    .site-menu a[aria-current="page"] {
      background: var(--nav-active-bg);
      color: var(--ink);
      font-weight: 600;
    }

    .site-header.is-wide .menu-button { display: none; }

    .site-header.is-wide .site-menu {
      position: static;
      display: flex;
      align-items: center;
      gap: 2px;
      inline-size: auto;
      max-inline-size: none;
      block-size: auto;
      max-block-size: none;
      overflow: visible;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
    }

    .site-header.is-wide .site-menu::backdrop { display: none; }
    .site-header.is-wide .site-menu a { min-block-size: 32px; padding: 0 11px; }

    @supports not selector(:popover-open) {
      [popover]:not(.is-popover-open) { display: none; }
    }

    .home-main { flex: 1; }

    /* Hero + Search */
    .hero {
      padding: 52px 0 40px;
      text-align: center;
    }

    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px;
      border-radius: var(--radius-control);
      background: var(--surface);
      border: 1px solid var(--line);
      color: var(--ink);
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .hero-eyebrow-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--status-green);
      flex-shrink: 0;
    }

    .headline {
      margin: 0 auto;
      max-inline-size: 720px;
      font-family: var(--font-display);
      font-size: clamp(2rem, 4.4vw, 3.2rem);
      font-weight: 700;
      line-height: 1.1;
      letter-spacing: -0.025em;
      color: var(--ink);
    }

    .headline .core {
      color: var(--accent);
    }

    .sub {
      margin: 14px auto 0;
      max-inline-size: 560px;
      color: var(--ink-muted);
      font-size: 16.5px;
      line-height: 1.6;
    }

    .hero-search-container {
      width: min(700px, 100%);
      margin: 26px auto 0;
      border-radius: 10px;
      background: var(--surface);
      border: 1px solid var(--line);
      box-shadow: var(--shadow-sm);
      padding: 5px;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .hero-search-container:focus-within {
      border-color: var(--line-strong);
      box-shadow: var(--shadow-md);
    }

    .hero-search {
      display: grid;
      grid-template-columns: auto 1fr auto auto;
      align-items: center;
      gap: 8px;
      padding-inline-start: 12px;
    }

    .search-icon {
      color: var(--ink-muted);
      display: grid;
      place-items: center;
    }

    .hero-search input {
      min-width: 0;
      border: 0;
      outline: 0;
      background: transparent;
      color: var(--ink);
      font-size: 15px;
      padding: 9px 4px;
    }

    .hero-search input::placeholder {
      color: var(--ink-muted);
    }

    .hero-search-clear {
      inline-size: 30px;
      block-size: 30px;
      border: 0;
      border-radius: var(--radius-control);
      background: transparent;
      color: var(--ink-muted);
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
      display: grid;
      place-items: center;
    }

    .hero-search-clear:hover {
      background: var(--nav-hover-bg);
      color: var(--ink);
    }

    .hero-search-clear[hidden] {
      display: none;
    }

    .hero-search-go {
      min-block-size: 40px;
      padding: 0 18px;
      border: 0;
      border-radius: var(--radius-control);
      background: var(--accent);
      color: var(--accent-ink);
      font-size: 14px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: background-color 140ms ease;
    }

    .hero-search-go:hover {
      background: var(--accent-hover);
    }

    .suggestions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
      margin-top: 14px;
    }

    .suggestion {
      min-block-size: 30px;
      padding: 0 11px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink-muted);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
    }

    .suggestion:hover {
      background: var(--nav-hover-bg);
      border-color: var(--line-strong);
      color: var(--ink);
    }

    /* In-Page Search Results */
    .search-results-section {
      padding: 0 0 36px;
    }

    .search-results-section[hidden] {
      display: none;
    }

    .results-box {
      background: var(--surface-2);
      border: 1px solid var(--line);
      border-radius: var(--radius-card);
      padding: 22px;
    }

    .results-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }

    .results-title {
      margin: 0;
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 700;
      color: var(--ink);
    }

    .results-reset {
      min-block-size: 32px;
      padding: 0 12px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink-subtle);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .results-reset:hover {
      border-color: var(--line-strong);
      background: var(--nav-hover-bg);
      color: var(--ink);
    }

    /* Featured Sections */
    .featured {
      padding: 36px 0 48px;
      background: var(--surface-2);
      border-top: 1px solid var(--line-soft);
      border-bottom: 1px solid var(--line-soft);
    }

    .featured-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }

    .featured-title {
      margin: 0;
      font-family: var(--font-display);
      font-size: 20px;
      font-weight: 700;
      color: var(--ink);
      letter-spacing: -0.015em;
    }

    .featured-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .featured-view {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--ink-muted);
      font-size: 13.5px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: var(--radius-control);
      white-space: nowrap;
      transition: background-color 120ms ease, color 120ms ease;
    }

    .featured-view:hover {
      background: var(--nav-hover-bg);
      color: var(--ink);
    }

    .featured-arrow {
      inline-size: 34px;
      block-size: 34px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      display: grid;
      place-items: center;
      cursor: pointer;
      touch-action: manipulation;
    }

    .featured-arrow:hover {
      border-color: var(--line-strong);
      background: var(--nav-hover-bg);
    }

    .featured-rail {
      display: flex;
      gap: 14px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      overscroll-behavior-x: contain;
      padding: 2px 1px 8px;
      scrollbar-width: none;
    }

    .featured-rail::-webkit-scrollbar { display: none; }

    @media (prefers-reduced-motion: no-preference) {
      .featured-rail { scroll-behavior: smooth; }
    }

    .featured-rail > .featured-card {
      flex: 0 0 min(340px, 84vw);
      scroll-snap-align: start;
    }

    .featured-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }

    .featured-head.is-spaced {
      margin-top: 38px;
      padding-top: 28px;
      border-top: 1px solid var(--line-soft);
    }

    .featured-card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius-card);
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-block-size: 204px;
      transition: border-color 140ms ease, background-color 140ms ease;
    }

    .featured-card:hover {
      border-color: var(--line-strong);
    }

    .featured-card.compact {
      min-block-size: 182px;
    }

    .featured-card h3 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 16.5px;
      font-weight: 700;
      color: var(--ink);
    }

    .featured-byline {
      margin: 3px 0 10px;
      font-size: 12.5px;
      color: var(--ink-muted);
    }

    .featured-kind {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: var(--radius-badge);
      background: var(--surface-2);
      border: 1px solid var(--line-soft);
      color: var(--ink-muted);
      font-size: 11.5px;
      font-weight: 600;
    }

    .featured-summary {
      margin: 10px 0 0;
      font-size: 13.5px;
      color: var(--ink-muted);
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .featured-card-foot {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--line-soft);
      font-size: 12px;
      color: var(--ink-muted);
    }

    .featured-stat {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }

    .featured-install {
      margin-inline-start: auto;
      min-block-size: 30px;
      padding: 0 11px;
      border: 1px solid var(--line);
      border-radius: var(--radius-control);
      background: var(--surface-2);
      color: var(--ink);
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
    }

    .featured-install:hover {
      border-color: var(--accent);
      background: var(--accent);
      color: var(--accent-ink);
    }

    /* Browseable Directory & Publishers Sections */
    .directory-section,
    .publishers-section {
      padding: 40px 0 12px;
      scroll-margin-top: 76px;
    }

    .publishers-section {
      padding-bottom: 36px;
    }

    .publisher-head {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }

    .publisher-head .featured-byline {
      margin: 2px 0 0;
      font-family: var(--font-mono);
      font-size: 12px;
    }

    .publisher-avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface-2);
      color: var(--accent);
      font-family: var(--font-display);
      font-size: 13px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .directory-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }

    .directory-tabs {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .directory-tab {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-block-size: 36px;
      padding: 0 12px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink-muted);
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
    }

    .directory-tab:hover {
      background: var(--nav-hover-bg);
      border-color: var(--line-strong);
      color: var(--ink);
    }

    .directory-tab[aria-pressed="true"] {
      background: var(--nav-active-bg);
      border-color: var(--line-strong);
      color: var(--ink);
    }

    .directory-tab-count {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: var(--radius-badge);
      background: var(--surface-2);
      color: var(--ink-muted);
    }

    .directory-tab[aria-pressed="true"] .directory-tab-count {
      background: var(--accent-soft);
      color: var(--accent);
    }

    .directory-meta {
      font-size: 13px;
      font-weight: 500;
      color: var(--ink-muted);
    }

    .directory-more-wrap {
      display: flex;
      justify-content: center;
      margin-top: 24px;
    }

    .directory-more-btn {
      min-block-size: 38px;
      padding: 0 18px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--ink);
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .directory-more-btn:hover {
      background: var(--nav-hover-bg);
      border-color: var(--line-strong);
    }

    /* Categories & Proof Stats */
    .categories {
      padding: 36px 0 24px;
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px;
    }

    .cat-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 18px;
      border-radius: var(--radius-card);
      background: var(--surface);
      border: 1px solid var(--line);
      transition: background-color 140ms ease, border-color 140ms ease;
    }

    .cat-item:hover {
      background: var(--surface-2);
      border-color: var(--line-strong);
    }

    .cat-icon {
      inline-size: 36px;
      block-size: 36px;
      border-radius: var(--radius-control);
      border: 1px solid var(--line-soft);
      background: var(--surface-2);
      color: var(--accent);
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }

    .cat-name {
      display: block;
      font-family: var(--font-display);
      font-size: 15px;
      font-weight: 700;
      color: var(--ink);
    }

    .cat-desc {
      display: block;
      font-size: 12.5px;
      color: var(--ink-muted);
    }

    .cat-arrow {
      margin-inline-start: auto;
      font-size: 18px;
      color: var(--ink-muted);
    }

    .proof-bar {
      padding: 20px 0 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
    }

    .proof-item {
      display: inline-flex;
      align-items: baseline;
      gap: 7px;
    }

    .proof-num {
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 700;
      color: var(--ink);
    }

    .proof-label {
      font-size: 13.5px;
      color: var(--ink-muted);
    }

    .proof-sep {
      inline-size: 1px;
      block-size: 18px;
      background: var(--line);
    }

    /* Footer aligned with docs.coreblow.com */
    .site-footer {
      background: var(--surface-2);
      border-top: 1px solid var(--line-soft);
      padding: 44px 0 32px;
      color: var(--ink-muted);
      font-size: 13.5px;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 28px;
      padding-bottom: 32px;
      border-bottom: 1px solid var(--line-soft);
    }

    .footer-col-title {
      margin: 0 0 12px;
      font-size: 13px;
      font-weight: 700;
      color: var(--ink);
    }

    .footer-col-links {
      display: grid;
      gap: 9px;
    }

    .footer-col-links a:hover {
      color: var(--ink);
      text-decoration: underline;
    }

    .footer-bottom {
      padding-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .footer-brand {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 700;
      color: var(--ink);
    }

    @media (max-width: 960px) {
      .featured-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .categories-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 640px) {
      .header-inner { gap: 8px; width: calc(100% - 24px); }
      .brand-tag { display: none; }
      .menu-button,
      .theme-toggle { padding: 0 10px; min-block-size: 32px; font-size: 12.5px; }
      .hero { padding: 36px 0 28px; }
      .hero-search { padding-inline-start: 10px; gap: 6px; }
      .hero-search-go-label { display: none; }
      .hero-search-go { padding: 0 14px; min-block-size: 38px; }
      .featured-title { font-size: 18px; }
      .featured-view { padding: 4px 8px; font-size: 13px; }
      .featured-arrow { inline-size: 32px; block-size: 32px; }
      .featured-grid,
      .categories-grid { grid-template-columns: 1fr; }
      .proof-sep { display: none; }
      .footer-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="app-shell">
    <header class="site-header" id="siteHeader">
      <div class="header-inner">
        <a class="brand" href="/corehub">
          <span class="brand-mark" aria-hidden="true">
            <img src="/assets/coreblow-vortex.png" width="26" height="26" alt="" style="display:block;object-fit:contain;" />
          </span>
          <span>CoreHub</span>
          <span class="brand-tag">Registry</span>
        </a>

        <nav class="site-nav" aria-label="Primary">
          <button
            class="menu-button"
            type="button"
            popovertarget="site-menu"
            popovertargetaction="toggle"
            aria-controls="site-menu"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>
            </svg>
            <span>Menu</span>
          </button>

          <ul id="site-menu" class="site-menu" popover="auto">
            <li><a href="/">Website</a></li>
            <li><a href="/corehub#directory" aria-current="page" data-nav-view="all">Directory</a></li>
            <li><a href="/corehub#publishers" data-nav-view="publishers">Publishers</a></li>
            <li><a href="https://docs.coreblow.com/integrations/plugins/corehub-cli-and-catalog" target="_blank" rel="noopener">Docs</a></li>
            <li><a href="https://github.com/coreblow/corehub" target="_blank" rel="noopener">GitHub</a></li>
          </ul>
        </nav>

        <div class="header-actions">
          <button class="theme-toggle" type="button" data-theme-toggle aria-label="Toggle color theme">Dark</button>
        </div>
      </div>
    </header>

    <main class="home-main">
      <section class="hero">
        <div class="container">
          <div class="hero-eyebrow">
            <span class="hero-eyebrow-dot" aria-hidden="true"></span>
            <span>CoreBlow Registry · ${coreHubKindCounts.all} packages</span>
          </div>
          <h1 class="headline"><span class="core">CoreHub</span> for Skills and Plugins</h1>
          <p class="sub">Find trusted CoreBlow extensions, verified publishers, and one-line installs.</p>

          <div class="hero-search-container">
            <form class="hero-search" role="search" aria-label="Search CoreHub">
              <span class="search-icon" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.34-4.34"/></svg>
              </span>
              <input id="corehub-home-search" type="text" inputmode="search" autocomplete="off" placeholder="Search ${coreHubKindCounts.all} skills, plugins, providers, and channels..." aria-label="Search CoreHub" />
              <button class="hero-search-clear" id="searchClearBtn" type="button" aria-label="Clear search" hidden>&times;</button>
              <button class="hero-search-go" type="submit">
                <span class="hero-search-go-label">Search</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </form>
          </div>

          <div class="suggestions" aria-label="Popular searches">
            <button class="suggestion" type="button">discord</button>
            <button class="suggestion" type="button">anthropic</button>
            <button class="suggestion" type="button">github</button>
            <button class="suggestion" type="button">memory</button>
            <button class="suggestion" type="button">plugin</button>
          </div>
        </div>
      </section>

      <section class="search-results-section" id="searchResultsSection" aria-live="polite" hidden>
        <div class="container">
          <div class="results-box">
            <div class="results-head">
              <h2 class="results-title" id="resultsTitle">Search results</h2>
              <button type="button" class="results-reset" id="resultsResetBtn">Clear results</button>
            </div>
            <div class="featured-grid" id="searchResultsGrid"></div>
          </div>
        </div>
      </section>

      <section class="featured" aria-labelledby="featured-skills-title">
        <div class="container">
          <div class="featured-head">
            <h2 class="featured-title" id="featured-skills-title">Featured Extensions</h2>
            <div class="featured-actions">
              <a class="featured-view" href="/corehub#directory" data-kind-jump="all">
                View all
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
              <button class="featured-arrow" id="railPrevBtn" type="button" aria-label="Previous featured extension">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button class="featured-arrow" id="railNextBtn" type="button" aria-label="Next featured extension">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>

          <div class="featured-rail" id="featuredRail" aria-label="Featured CoreHub entries">
            ${coreHubFeaturedHtml}
          </div>

          <div class="featured-head is-spaced">
            <h2 class="featured-title">Featured Plugins</h2>
            <div class="featured-actions">
              <a class="featured-view" href="/corehub?kind=plugin#directory" data-kind-jump="plugin">
                View all
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>

          <div class="featured-grid" aria-label="Featured CoreHub plugins">
            ${coreHubPluginFeaturedHtml}
          </div>
        </div>
      </section>

      <section class="directory-section" id="directory" aria-labelledby="directory-title">
        <div class="container">
          <div class="featured-head">
            <h2 class="featured-title" id="directory-title">Browse Directory</h2>
            <span class="directory-meta" id="directoryCountMeta">Showing 1–${Math.min(24, coreHubKindCounts.all)} of ${coreHubKindCounts.all} packages</span>
          </div>

          <div class="directory-toolbar">
            <div class="directory-tabs" role="group" aria-label="Filter packages by kind">
              <button type="button" class="directory-tab" data-kind-filter="all" aria-pressed="true">
                All <span class="directory-tab-count">${coreHubKindCounts.all}</span>
              </button>
              <button type="button" class="directory-tab" data-kind-filter="skill" aria-pressed="false">
                Skills <span class="directory-tab-count">${coreHubKindCounts.skill}</span>
              </button>
              <button type="button" class="directory-tab" data-kind-filter="plugin" aria-pressed="false">
                Plugins <span class="directory-tab-count">${coreHubKindCounts.plugin}</span>
              </button>
              <button type="button" class="directory-tab" data-kind-filter="provider" aria-pressed="false">
                Providers <span class="directory-tab-count">${coreHubKindCounts.provider}</span>
              </button>
              <button type="button" class="directory-tab" data-kind-filter="channel" aria-pressed="false">
                Channels <span class="directory-tab-count">${coreHubKindCounts.channel}</span>
              </button>
            </div>
          </div>

          <div class="featured-grid" id="directoryGrid" aria-live="polite">
            ${coreHubInitialDirectoryHtml}
          </div>

          <div class="directory-more-wrap" id="directoryMoreWrap"${coreHubKindCounts.all <= 24 ? " hidden" : ""}>
            <button type="button" class="directory-more-btn" id="directoryShowMore">Show more packages</button>
          </div>
        </div>
      </section>

      <section class="categories" aria-label="CoreHub categories">
        <div class="container">
          <div class="categories-grid">
            <a href="/corehub?kind=skill#directory" class="cat-item" data-kind-jump="skill">
              <span class="cat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.29 7 8.71 5 8.71-5"/></svg>
              </span>
              <span>
                <span class="cat-name">Skills</span>
                <span class="cat-desc">${coreHubKindCounts.skill} agent skill bundles</span>
              </span>
              <span class="cat-arrow" aria-hidden="true">&rsaquo;</span>
            </a>

            <a href="/corehub?kind=plugin#directory" class="cat-item" data-kind-jump="plugin">
              <span class="cat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
              </span>
              <span>
                <span class="cat-name">Plugins</span>
                <span class="cat-desc">${coreHubKindCounts.plugin} gateway plugins</span>
              </span>
              <span class="cat-arrow" aria-hidden="true">&rsaquo;</span>
            </a>

            <a href="/corehub?kind=provider#directory" class="cat-item" data-kind-jump="provider">
              <span class="cat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
              </span>
              <span>
                <span class="cat-name">Providers</span>
                <span class="cat-desc">${coreHubKindCounts.provider} model &amp; cloud providers</span>
              </span>
              <span class="cat-arrow" aria-hidden="true">&rsaquo;</span>
            </a>

            <a href="/corehub?kind=channel#directory" class="cat-item" data-kind-jump="channel">
              <span class="cat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </span>
              <span>
                <span class="cat-name">Channels</span>
                <span class="cat-desc">${coreHubKindCounts.channel} messaging channels</span>
              </span>
              <span class="cat-arrow" aria-hidden="true">&rsaquo;</span>
            </a>

            <a href="/corehub#publishers" class="cat-item">
              <span class="cat-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.74"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>
              </span>
              <span>
                <span class="cat-name">Publishers</span>
                <span class="cat-desc">${coreHubPublisherCount} verified orgs</span>
              </span>
              <span class="cat-arrow" aria-hidden="true">&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      <section class="publishers-section" id="publishers" aria-labelledby="publishers-title">
        <div class="container">
          <div class="featured-head">
            <h2 class="featured-title" id="publishers-title">Verified Publishers</h2>
            <a class="featured-view" href="https://docs.coreblow.com/integrations/plugins/corehub-trust-and-artifacts" target="_blank" rel="noopener">
              Trust model
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
          <div class="featured-grid">
            ${coreHubPublishersHtml}
          </div>
        </div>
      </section>

      <div class="container">
        <div class="proof-bar" aria-label="CoreHub stats">
          <div class="proof-item"><span class="proof-num">${coreHubKindCounts.all}</span><span class="proof-label">packages</span></div>
          <span class="proof-sep" aria-hidden="true"></span>
          <div class="proof-item"><span class="proof-num">${coreHubPublisherCount}</span><span class="proof-label">publishers</span></div>
          <span class="proof-sep" aria-hidden="true"></span>
          <div class="proof-item"><span class="proof-num">${coreHubDownloadableCount}</span><span class="proof-label">installable</span></div>
          <span class="proof-sep" aria-hidden="true"></span>
          <div class="proof-item"><span class="proof-num">${coreHubVerifiedCount}</span><span class="proof-label">verified</span></div>
        </div>
      </div>
    </main>

    <footer class="site-footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <h3 class="footer-col-title">Browse</h3>
            <div class="footer-col-links">
              <a href="/corehub?kind=skill#directory" data-kind-jump="skill">Skills</a>
              <a href="/corehub?kind=plugin#directory" data-kind-jump="plugin">Plugins</a>
              <a href="/corehub?kind=provider#directory" data-kind-jump="provider">Providers</a>
              <a href="/corehub?kind=channel#directory" data-kind-jump="channel">Channels</a>
              <a href="/corehub#publishers">Publishers</a>
            </div>
          </div>
          <div class="footer-col">
            <h3 class="footer-col-title">Publish</h3>
            <div class="footer-col-links">
              <a href="https://docs.coreblow.com/integrations/plugins/corehub-cli-and-catalog" target="_blank" rel="noopener">CoreHub CLI &amp; Publishing</a>
              <a href="https://docs.coreblow.com/integrations/plugins/plugins-management" target="_blank" rel="noopener">Plugins &amp; Skills Guide</a>
              <a href="https://docs.coreblow.com/integrations/plugins/corehub-trust-and-artifacts" target="_blank" rel="noopener">Trust Model &amp; Artifacts</a>
            </div>
          </div>
          <div class="footer-col">
            <h3 class="footer-col-title">Community</h3>
            <div class="footer-col-links">
              <a href="https://github.com/coreblow/corehub" target="_blank" rel="noopener">GitHub</a>
              <a href="https://docs.coreblow.com" target="_blank" rel="noopener">Documentation</a>
              <a href="/">CoreBlow Website</a>
            </div>
          </div>
          <div class="footer-col">
            <h3 class="footer-col-title">Developers</h3>
            <div class="footer-col-links">
              <a href="/corehub/api/v1">Registry API (JSON)</a>
              <a href="/corehub/catalog.json">Catalog JSON</a>
              <a href="https://workers.cloudflare.com" target="_blank" rel="noopener">Cloudflare Workers</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span class="footer-brand">CoreHub</span>
          <span>CoreBlow Sovereign Package Registry</span>
        </div>
      </div>
    </footer>
  </div>

  <script type="application/json" id="corehub-directory-data">${coreHubDirectoryJson}</script>
  <script type="module">
    const themeBtn = document.querySelector("[data-theme-toggle]");
    function syncThemeLabel() {
      if (!themeBtn) return;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      themeBtn.textContent = isDark ? "Light" : "Dark";
    }
    syncThemeLabel();
    themeBtn?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("cb-docs-theme", next); } catch {}
      syncThemeLabel();
    });

    const header = document.getElementById("siteHeader");
    const headerInner = header.querySelector(".header-inner");
    const siteMenu = document.getElementById("site-menu");
    const menuBtn = header.querySelector('[popovertarget="site-menu"]');
    const hasNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");
    let lastHeaderWidth = 0;

    function isPopoverOpen() {
      return hasNativePopover
        ? siteMenu.matches(":popover-open")
        : siteMenu.classList.contains("is-popover-open");
    }

    function setPopoverOpen(open) {
      if (hasNativePopover) {
        try {
          if (open) siteMenu.showPopover();
          else siteMenu.hidePopover();
        } catch {}
      } else {
        siteMenu.classList.toggle("is-popover-open", open);
        menuBtn?.setAttribute("aria-expanded", String(open));
      }
    }

    if (!hasNativePopover && menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        setPopoverOpen(!isPopoverOpen());
      });
      document.addEventListener("click", (event) => {
        if (isPopoverOpen() && !siteMenu.contains(event.target) && event.target !== menuBtn) {
          setPopoverOpen(false);
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isPopoverOpen()) setPopoverOpen(false);
      });
    }

    function updateNavLayout() {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains("is-wide");
      if (!wasWide && currentWidth <= lastHeaderWidth && lastHeaderWidth > 0) return;
      lastHeaderWidth = currentWidth;

      const wasOpen = !wasWide && isPopoverOpen();
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      siteMenu.removeAttribute("popover");

      const fits = headerInner.scrollWidth <= headerInner.clientWidth;
      if (!fits) {
        header.classList.remove("is-wide");
        siteMenu.setAttribute("popover", "auto");
        if (wasOpen) setPopoverOpen(true);
      } else {
        siteMenu.classList.remove("is-popover-open");
      }
      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    }

    const navObserver = new ResizeObserver(() => updateNavLayout());
    navObserver.observe(header);
    navObserver.observe(siteMenu);
    updateNavLayout();

    const searchForm = document.querySelector("form[role='search']");
    const heroInput = document.getElementById("corehub-home-search");
    const clearBtn = document.getElementById("searchClearBtn");
    const suggestionButtons = Array.from(document.querySelectorAll(".suggestion"));
    const resultsSection = document.getElementById("searchResultsSection");
    const resultsTitle = document.getElementById("resultsTitle");
    const resultsGrid = document.getElementById("searchResultsGrid");
    const resultsResetBtn = document.getElementById("resultsResetBtn");
    const navViewLinks = Array.from(siteMenu.querySelectorAll("[data-nav-view]"));
    const publishersSection = document.getElementById("publishers");

    function setActiveCoreHubNav(view) {
      navViewLinks.forEach((link) => {
        if (link.dataset.navView === view) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    }

    function closeMobileMenu() {
      if (!header.classList.contains("is-wide") && isPopoverOpen()) {
        setPopoverOpen(false);
      }
    }

    function escapeText(v) {
      const d = document.createElement("div");
      d.textContent = String(v || "");
      return d.innerHTML;
    }

    function getCoreHubActionClient(entry, isDownloadable) {
      const id = String(entry && entry.id || "");
      if (isDownloadable === true) {
        return {
          label: "Install",
          badge: "installable",
          command: "corehub install " + id + " --registry https://coreblow.com/corehub",
        };
      }
      if (entry && entry.kind === "skill") {
        return {
          label: "Bundled",
          badge: "bundled",
          command: "coreblow skills info " + id,
        };
      }
      const slug = id.startsWith("@coreblow/") ? id.slice("@coreblow/".length) : id;
      return {
        label: "Enable",
        badge: "bundled",
        command: "coreblow plugins enable " + slug,
      };
    }

    function wireInstallButtons(root) {
      root.querySelectorAll(".featured-install").forEach((btn) => {
        if (btn.hasAttribute("data-filter-publisher")) return;
        if (!btn.dataset.originalHtml) {
          btn.dataset.originalHtml = btn.innerHTML;
        }
        btn.addEventListener("click", () => {
          const cmd = btn.getAttribute("title");
          if (!cmd) return;
          navigator.clipboard.writeText(cmd).then(() => {
            clearTimeout(Number(btn.dataset.copyTimer || 0));
            btn.textContent = "Copied!";
            const timerId = setTimeout(() => {
              btn.innerHTML = btn.dataset.originalHtml || "Install";
            }, 1600);
            btn.dataset.copyTimer = String(timerId);
          }).catch(() => {});
        });
      });
    }

    function renderEntryCards(items) {
      return items.map((entry) => {
        const pub = typeof entry.publisher === "string"
          ? entry.publisher
          : ((entry.publisher && (entry.publisher.displayName || entry.publisher.handle)) || "CoreBlow");
        const isDownloadable = entry.downloadEnabled === true ||
          (Array.isArray(entry.versions) && entry.versions.some((v) => v && v.artifact && v.artifact.downloadEnabled === true));
        const action = getCoreHubActionClient(entry, isDownloadable);
        const reviewState = typeof entry.review === "string"
          ? entry.review
          : ((entry.review && entry.review.state) || "verified");
        return '<article class="featured-card compact">'
          + '<div class="featured-card-main">'
          + '<h3>' + escapeText(entry.name || entry.id) + '</h3>'
          + '<p class="featured-byline">by ' + escapeText(pub) + '</p>'
          + '<span class="featured-kind">' + escapeText(entry.kind || "package") + '</span>'
          + '<p class="featured-summary">' + escapeText(entry.summary || "") + '</p>'
          + '</div>'
          + '<div class="featured-card-foot">'
          + '<span class="featured-stat">' + escapeText(reviewState) + '</span>'
          + '<span class="featured-stat">' + escapeText(action.badge) + '</span>'
          + '<button class="featured-install" type="button" title="' + escapeText(action.command) + '">' + escapeText(action.label) + '</button>'
          + '</div></article>';
      }).join("");
    }

    const directoryDataEl = document.getElementById("corehub-directory-data");
    const directoryItems = directoryDataEl ? JSON.parse(directoryDataEl.textContent || "[]") : [];
    const directoryGrid = document.getElementById("directoryGrid");
    const directoryCountMeta = document.getElementById("directoryCountMeta");
    const directoryMoreWrap = document.getElementById("directoryMoreWrap");
    const directoryShowMore = document.getElementById("directoryShowMore");
    const directoryTabs = Array.from(document.querySelectorAll("[data-kind-filter]"));
    const directorySection = document.getElementById("directory");
    const PAGE_SIZE = 24;
    let activeDirectoryKind = "all";
    let directoryLimit = PAGE_SIZE;

    function getFilteredDirectoryItems() {
      const terms = String(heroInput.value || "")
        .toLowerCase()
        .split(/[^a-z0-9-]+/)
        .filter(Boolean);
      return directoryItems.filter((item) => {
        if (activeDirectoryKind !== "all" && item.kind !== activeDirectoryKind) return false;
        if (!terms.length) return true;
        const haystack = [
          item.id,
          item.kind,
          item.name,
          item.summary,
          item.publisher,
          ...(Array.isArray(item.tags) ? item.tags : []),
          ...(Array.isArray(item.capabilities) ? item.capabilities : []),
        ].join(" ").toLowerCase();
        return terms.every((term) => haystack.includes(term));
      });
    }

    function renderDirectory() {
      if (!directoryGrid) return;
      const filtered = getFilteredDirectoryItems();
      const visible = filtered.slice(0, directoryLimit);
      directoryGrid.innerHTML = visible.length
        ? renderEntryCards(visible)
        : '<p style="margin:0;color:var(--ink-muted);grid-column:1/-1;">No matching packages in this category.</p>';
      wireInstallButtons(directoryGrid);
      if (directoryCountMeta) {
        directoryCountMeta.textContent = filtered.length
          ? "Showing 1–" + visible.length + " of " + filtered.length + " packages"
          : "0 packages matched";
      }
      if (directoryMoreWrap && directoryShowMore) {
        const remaining = filtered.length - visible.length;
        directoryMoreWrap.hidden = remaining <= 0;
        if (remaining > 0) {
          directoryShowMore.textContent = "Show more (" + remaining + " remaining)";
        }
      }
    }

    function setDirectoryKind(kind, scrollIntoView = false) {
      const allowed = new Set(["all", "skill", "plugin", "provider", "channel"]);
      activeDirectoryKind = allowed.has(kind) ? kind : "all";
      directoryLimit = PAGE_SIZE;
      directoryTabs.forEach((tab) => {
        tab.setAttribute("aria-pressed", String(tab.dataset.kindFilter === activeDirectoryKind));
      });
      setActiveCoreHubNav("all");
      renderDirectory();
      if (scrollIntoView && directorySection) {
        directorySection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    directoryTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        setDirectoryKind(tab.dataset.kindFilter || "all", false);
      });
    });

    directoryShowMore?.addEventListener("click", () => {
      directoryLimit += PAGE_SIZE;
      renderDirectory();
    });

    navViewLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const view = link.dataset.navView;
        if (view === "all") {
          event.preventDefault();
          closeMobileMenu();
          resultsSection.hidden = true;
          setDirectoryKind("all", true);
        } else if (view === "publishers") {
          event.preventDefault();
          closeMobileMenu();
          setActiveCoreHubNav("publishers");
          publishersSection?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    document.querySelectorAll("[data-kind-jump]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        resultsSection.hidden = true;
        setDirectoryKind(link.getAttribute("data-kind-jump") || "all", true);
      });
    });

    document.querySelectorAll("[data-filter-publisher]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pubName = btn.getAttribute("data-filter-publisher") || "";
        heroInput.value = pubName;
        syncClearBtn();
        resultsSection.hidden = true;
        setDirectoryKind("all", true);
      });
    });

    async function searchCoreHub(value) {
      const query = String(value || "").trim();
      if (!query) {
        resultsSection.hidden = true;
        directoryLimit = PAGE_SIZE;
        renderDirectory();
        return;
      }
      directoryLimit = PAGE_SIZE;
      renderDirectory();
      resultsSection.hidden = false;
      resultsTitle.textContent = 'Searching for "' + query + '"...';
      resultsGrid.innerHTML = "";
      try {
        const kindParam = activeDirectoryKind !== "all" ? "&kind=" + encodeURIComponent(activeDirectoryKind) : "";
        const res = await fetch("/corehub/api/v1/search?q=" + encodeURIComponent(query) + kindParam);
        const payload = await res.json();
        const items = Array.isArray(payload.data) ? payload.data : [];
        resultsTitle.textContent = items.length + ' result' + (items.length === 1 ? "" : "s") + ' for "' + query + '"';
        if (!items.length) {
          resultsGrid.innerHTML = '<p style="margin:0;color:var(--ink-muted);grid-column:1/-1;">No matching packages found. Try "discord", "anthropic", "github", or "plugin".</p>';
          return;
        }
        resultsGrid.innerHTML = renderEntryCards(items);
        wireInstallButtons(resultsGrid);
      } catch {
        resultsTitle.textContent = "Search failed";
        resultsGrid.innerHTML = '<p style="margin:0;color:var(--ink-muted);">Unable to load search results right now.</p>';
      }
    }

    function syncClearBtn() {
      clearBtn.hidden = !heroInput.value.trim();
    }

    heroInput.addEventListener("input", () => {
      syncClearBtn();
      directoryLimit = PAGE_SIZE;
      renderDirectory();
      if (!heroInput.value.trim()) {
        resultsSection.hidden = true;
      }
    });
    clearBtn.addEventListener("click", () => {
      heroInput.value = "";
      syncClearBtn();
      resultsSection.hidden = true;
      setDirectoryKind("all", false);
      heroInput.focus();
    });

    resultsResetBtn.addEventListener("click", () => {
      heroInput.value = "";
      syncClearBtn();
      resultsSection.hidden = true;
      setDirectoryKind("all", false);
    });

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      searchCoreHub(heroInput.value);
    });

    suggestionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        heroInput.value = button.textContent.trim();
        syncClearBtn();
        searchCoreHub(button.textContent);
      });
    });

    const initialKind = new URLSearchParams(window.location.search).get("kind");
    setDirectoryKind(initialKind || "all", false);

    const featuredRail = document.getElementById("featuredRail");
    const railPrevBtn = document.getElementById("railPrevBtn");
    const railNextBtn = document.getElementById("railNextBtn");

    railPrevBtn?.addEventListener("click", () => {
      featuredRail?.scrollBy({ left: -360 });
    });

    railNextBtn?.addEventListener("click", () => {
      featuredRail?.scrollBy({ left: 360 });
    });

    wireInstallButtons(document);
  </script>
</body>
</html>`;

const HTML_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";

function withSecurityHeaders(res) {
  const headers = new Headers(res.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  const contentType = (headers.get("Content-Type") || "").toLowerCase();
  if (contentType.includes("text/html")) {
    headers.set("Content-Security-Policy", HTML_CSP);
  } else if (contentType.includes("image/svg+xml")) {
    headers.set("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'");
  }
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

async function routeRequest(request, env) {
  const url = new URL(request.url);

  if (url.pathname === '/install.sh') {
    return new Response(INSTALL_SH, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  if (url.pathname === '/install-cli.sh') {
    return new Response(INSTALL_CLI_SH, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  if (url.pathname === '/install.ps1') {
    return new Response(INSTALL_PS1, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  if (url.pathname === '/assets/coreblow-vortex.png') {
    const bin = Uint8Array.from(atob(COREBLOW_VORTEX_PNG_BASE64), (c) => c.charCodeAt(0));
    return new Response(bin, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  if (url.pathname === '/health') {
    return new Response(JSON.stringify({ status: 'ok' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (url.pathname === '/dev') {
    return new Response(DEV_HTML, {
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (url.pathname === '/dev/mascot.png') {
    if (env?.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Local asset server is not enabled. Restart wrangler with --assets public.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    });
  }

  if (url.pathname === '/dev/mascot.svg') {
    return new Response(MASCOT_SVG, {
      headers: {
        'Content-Type': 'image/svg+xml;charset=UTF-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (url.pathname === '/corehub/api/v1' || url.pathname.startsWith('/corehub/api/v1/')) {
    return handleCoreHubApi(url, env);
  }

  if (url.pathname === '/corehub/catalog.json') {
    return new Response(JSON.stringify(COREHUB_CATALOG, null, 2), {
      headers: {
        'Content-Type': 'application/json;charset=UTF-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  if (url.pathname === '/corehub' || url.pathname === '/corehub/') {
    return new Response(COREHUB_SOVEREIGN_STORE_HTML, {
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  return new Response(HTML, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

export default {
  async fetch(request, env) {
    return withSecurityHeaders(await routeRequest(request, env));
  },
};
