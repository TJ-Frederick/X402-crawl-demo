export function getFrontendHtml(paymentAddress: string, settlementAddress: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Web Crawl — Crawl any website</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28'><rect width='28' height='28' rx='6' fill='%23f6821f'/><path d='M6 8h16v2H6zM6 13h12v2H6zM6 18h14v2H6z' fill='%23fff' opacity='.95'/></svg>">
<style>
  :root {
    --cf-orange: #f6821f;
    --cf-orange-hover: #e5760e;
    --cf-orange-light: #fff3e8;
    --cf-orange-ring: rgba(246, 130, 31, 0.15);

    --gray-0: #ffffff;
    --gray-1: #f9f9fa;
    --gray-2: #f2f2f4;
    --gray-3: #e5e7eb;
    --gray-4: #d1d3d8;
    --gray-5: #9da0a7;
    --gray-6: #6b7080;
    --gray-7: #404553;
    --gray-8: #2c2f3b;
    --gray-9: #1a1a2e;

    --success: #059669;
    --success-bg: #ecfdf5;
    --danger: #dc2626;
    --danger-bg: #fef2f2;
    --warning: #d97706;
    --warning-bg: #fffbeb;
    --info: #2563eb;

    --border: #e5e7eb;
    --border-hover: #d1d3d8;
    --border-focus: var(--cf-orange);

    --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
    --shadow-md: 0 4px 12px rgba(0,0,0,0.06);

    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;

    --sidebar-w: 248px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: var(--gray-8);
    background: var(--gray-1);
    -webkit-font-smoothing: antialiased;
  }

  ::selection { background: var(--cf-orange-ring); color: var(--gray-9); }
  a { color: var(--cf-orange); text-decoration: none; }
  a:hover { text-decoration: underline; }

  code, pre, .mono {
    font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;
    font-size: 13px;
  }

  /* ── Layout ── */
  .app-layout { display: flex; min-height: 100vh; }

  /* ── Sidebar ── */
  .sidebar {
    width: var(--sidebar-w);
    background: var(--gray-0);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 100;
    transition: transform 0.25s ease;
  }

  .sidebar-brand {
    padding: 20px 20px 16px;
    border-bottom: 1px solid var(--border);
  }
  .sidebar-brand .logo-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .sidebar-brand .logo-row svg { flex-shrink: 0; }
  .sidebar-brand .wordmark {
    font-size: 15px;
    font-weight: 700;
    color: var(--gray-9);
    letter-spacing: -0.01em;
  }
  .sidebar-brand .tagline {
    font-size: 11px;
    color: var(--gray-5);
    margin-top: 6px;
    line-height: 1.4;
  }

  .sidebar-nav { flex: 1; padding: 12px 0; }
  .sidebar-nav .nav-section-label {
    font-size: 11px;
    font-weight: 600;
    color: var(--gray-5);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 16px 20px 6px;
  }
  .sidebar-nav a {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 20px;
    font-size: 13.5px;
    color: var(--gray-7);
    text-decoration: none;
    border-left: 3px solid transparent;
    transition: all 0.12s;
  }
  .sidebar-nav a:hover {
    background: var(--gray-1);
    color: var(--gray-9);
    text-decoration: none;
  }
  .sidebar-nav a.active {
    background: var(--cf-orange-light);
    color: var(--cf-orange);
    font-weight: 600;
    border-left-color: var(--cf-orange);
  }
  .sidebar-nav a svg { flex-shrink: 0; opacity: 0.6; }
  .sidebar-nav a.active svg { opacity: 1; }

  .sidebar-footer {
    padding: 16px 20px;
    border-top: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .network-indicator {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--gray-6);
  }
  .network-indicator .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--success);
    flex-shrink: 0;
  }
  .protocol-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: var(--cf-orange-light);
    color: var(--cf-orange);
    padding: 3px 10px;
    border-radius: var(--radius-sm);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    width: fit-content;
  }

  /* ── Main Content ── */
  .main-content {
    flex: 1;
    margin-left: var(--sidebar-w);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* ── Top Bar ── */
  .top-bar {
    background: var(--gray-0);
    border-bottom: 1px solid var(--border);
    padding: 0 32px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 50;
  }
  .breadcrumb {
    font-size: 13px;
    color: var(--gray-5);
  }
  .breadcrumb strong {
    color: var(--gray-8);
    font-weight: 600;
  }

  .top-bar-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .wallet-pill {
    display: none;
    align-items: center;
    gap: 10px;
    background: var(--gray-1);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 5px 16px 5px 12px;
    font-size: 13px;
  }
  .wallet-pill.visible { display: flex; }
  .wallet-pill .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--success);
    flex-shrink: 0;
  }
  .wallet-pill .address {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: var(--gray-7);
    font-weight: 500;
  }
  .wallet-pill .divider {
    width: 1px;
    height: 16px;
    background: var(--border);
  }
  .wallet-pill .balance {
    font-weight: 600;
    color: var(--cf-orange);
    font-size: 12px;
  }

  /* ── Hamburger (mobile) ── */
  .hamburger {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: var(--gray-7);
  }
  .sidebar-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.3);
    z-index: 99;
  }

  /* ── Page Content ── */
  .page-content {
    flex: 1;
    padding: 32px;
    max-width: 900px;
  }

  .page-header { margin-bottom: 28px; }
  .page-header h1 {
    font-size: 28px;
    font-weight: 700;
    color: var(--gray-9);
    letter-spacing: -0.02em;
    margin-bottom: 8px;
  }
  .page-header .description {
    font-size: 14px;
    color: var(--gray-6);
    max-width: 600px;
    line-height: 1.6;
    margin-bottom: 14px;
  }
  .page-header-badges {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .pricing-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--gray-0);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 5px 14px;
    font-size: 12.5px;
    color: var(--gray-7);
    font-weight: 500;
  }
  .pricing-badge .amount {
    color: var(--cf-orange);
    font-weight: 700;
  }

  /* ── Search Bar ── */
  .search-container {
    display: flex;
    border: 2px solid var(--border);
    border-radius: var(--radius-md);
    overflow: hidden;
    transition: border-color 0.15s, box-shadow 0.15s;
    background: var(--gray-0);
    box-shadow: var(--shadow-sm);
  }
  .search-container:focus-within {
    border-color: var(--cf-orange);
    box-shadow: 0 0 0 3px var(--cf-orange-ring);
  }
  .search-icon {
    display: flex;
    align-items: center;
    padding: 0 0 0 16px;
    color: var(--gray-5);
  }
  .search-container input {
    flex: 1;
    border: none;
    padding: 13px 16px;
    font-size: 15px;
    font-family: inherit;
    color: var(--gray-9);
    background: transparent;
    outline: none;
  }
  .search-container input::placeholder { color: var(--gray-4); }
  .search-container .search-btn {
    background: var(--cf-orange);
    color: #fff;
    border: none;
    padding: 0 28px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.12s;
    white-space: nowrap;
  }
  .search-container .search-btn:hover { background: var(--cf-orange-hover); }
  .search-container .search-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* ── Advanced Options ── */
  .advanced-toggle {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: var(--gray-5);
    cursor: pointer;
    margin-top: 8px;
    user-select: none;
  }
  .advanced-toggle:hover { color: var(--gray-7); }
  .advanced-opts {
    display: none;
    margin-top: 8px;
    gap: 16px;
    align-items: center;
  }
  .advanced-opts.open { display: flex; }
  .advanced-opts select, .advanced-opts label {
    font-size: 13px;
    color: var(--gray-6);
  }
  .advanced-opts select {
    padding: 5px 8px;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    background: var(--gray-0);
    font-family: inherit;
  }

  /* ── Status Msg ── */
  .status-msg {
    font-size: 13px;
    color: var(--gray-5);
    min-height: 1.4em;
    margin-top: 10px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .status-msg.error { color: var(--danger); }

  /* ── Spinner ── */
  .spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid rgba(246, 130, 31, 0.2);
    border-top-color: var(--cf-orange);
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    vertical-align: middle;
    flex-shrink: 0;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ── Result Card ── */
  .result-card {
    background: var(--gray-0);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    margin-top: 20px;
    overflow: hidden;
    display: none;
    box-shadow: var(--shadow-sm);
  }
  .result-card.visible { display: block; }

  .result-section { border-bottom: 1px solid var(--border); }
  .result-section:last-child { border-bottom: none; }

  .result-section-header {
    padding: 16px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    user-select: none;
    transition: background 0.1s;
  }
  .result-section-header:hover { background: var(--gray-1); }
  .result-section-header h3 {
    font-size: 14.5px;
    font-weight: 600;
    color: var(--gray-9);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .result-section-header .chevron {
    transition: transform 0.2s;
    color: var(--gray-5);
    flex-shrink: 0;
  }
  .result-section-header.open .chevron { transform: rotate(90deg); }

  .result-section-header .meta-right {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 12px;
    color: var(--gray-5);
  }

  .result-section-body {
    padding: 0 24px 20px;
    display: none;
  }
  .result-section-body.open { display: block; }

  /* ── Key-Value Table ── */
  .kv-table { width: 100%; border-collapse: collapse; }
  .kv-table tr { border-bottom: 1px solid var(--gray-2); }
  .kv-table tr:last-child { border-bottom: none; }
  .kv-table td {
    padding: 11px 0;
    font-size: 13.5px;
    vertical-align: middle;
  }
  .kv-table td:first-child {
    color: var(--gray-6);
    font-weight: 500;
    width: 180px;
    padding-right: 24px;
  }
  .kv-table td:last-child { color: var(--gray-9); }
  .kv-table a { color: var(--info); }
  .kv-table a:hover { text-decoration: underline; }

  /* ── Markdown Preview ── */
  .md-preview {
    background: var(--gray-1);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 20px 24px;
    font-size: 14px;
    line-height: 1.7;
    color: var(--gray-8);
    max-height: 500px;
    overflow-y: auto;
  }
  .md-preview h1, .md-preview h2, .md-preview h3 { margin: 16px 0 8px; color: var(--gray-9); }
  .md-preview h1 { font-size: 22px; }
  .md-preview h2 { font-size: 18px; }
  .md-preview h3 { font-size: 15px; }
  .md-preview p { margin: 8px 0; }
  .md-preview ul, .md-preview ol { margin: 8px 0; padding-left: 24px; }
  .md-preview a { color: var(--cf-orange); }
  .md-preview code { background: var(--gray-2); padding: 1px 5px; border-radius: 3px; font-size: 12.5px; }
  .md-preview pre { background: var(--gray-2); padding: 12px; border-radius: var(--radius-sm); overflow-x: auto; }
  .md-preview pre code { background: transparent; padding: 0; }
  .md-preview blockquote { border-left: 3px solid var(--cf-orange); padding-left: 12px; color: var(--gray-6); margin: 8px 0; }

  .md-raw {
    background: var(--gray-1);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 16px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: var(--gray-6);
    max-height: 500px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    display: none;
  }

  .tab-bar {
    display: flex;
    gap: 0;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--border);
  }
  .tab-bar button {
    background: none;
    border: none;
    padding: 8px 16px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    color: var(--gray-5);
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.12s;
  }
  .tab-bar button.active {
    color: var(--cf-orange);
    border-bottom-color: var(--cf-orange);
  }
  .tab-bar button:hover { color: var(--gray-8); }

  /* ── Code Block ── */
  .code-block {
    background: var(--gray-1);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 14px 16px;
    position: relative;
    margin-top: 8px;
  }
  .code-block code {
    font-size: 12px;
    color: var(--gray-6);
    word-break: break-all;
    line-height: 1.5;
  }
  .copy-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    background: var(--gray-0);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 3px 10px;
    font-size: 11px;
    font-family: inherit;
    color: var(--gray-6);
    cursor: pointer;
    transition: all 0.12s;
  }
  .copy-btn:hover { background: var(--gray-2); color: var(--gray-8); }

  /* ── JSON Syntax ── */
  .json-key { color: var(--gray-8); font-weight: 500; }
  .json-str { color: #059669; }
  .json-num { color: #dc2626; }
  .json-bool { color: #2563eb; }
  .json-null { color: var(--gray-5); }

  /* ── Section Divider ── */
  .section-divider {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 44px 0 28px;
    color: var(--gray-5);
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .section-divider::before, .section-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── Buttons ── */
  .btn-primary {
    background: var(--cf-orange);
    color: #fff;
    border: none;
    border-radius: var(--radius-md);
    padding: 10px 24px;
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.12s, box-shadow 0.12s;
  }
  .btn-primary:hover { background: var(--cf-orange-hover); box-shadow: var(--shadow-sm); }
  .btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }

  .btn-secondary {
    background: var(--gray-0);
    color: var(--gray-7);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 10px 24px;
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.12s;
  }
  .btn-secondary:hover { background: var(--gray-1); border-color: var(--border-hover); }

  .btn-outline-orange {
    background: transparent;
    color: var(--cf-orange);
    border: 1px solid var(--cf-orange);
    border-radius: var(--radius-md);
    padding: 8px 20px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.12s;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .btn-outline-orange:hover { background: var(--cf-orange-light); }

  .btn-danger {
    background: var(--danger);
    color: #fff;
    border: none;
    border-radius: var(--radius-md);
    padding: 10px 20px;
    font-family: inherit;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
  }
  .btn-danger:hover { background: #b91c1c; }

  /* ── Swarm Section ── */
  .swarm-card {
    background: var(--gray-0);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-sm);
  }
  .swarm-card-header {
    padding: 24px;
    border-bottom: 1px solid var(--border);
  }
  .swarm-card-header h2 {
    font-size: 18px;
    font-weight: 700;
    color: var(--gray-9);
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .swarm-card-header .badge-advanced {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    background: var(--gray-2);
    color: var(--gray-6);
    padding: 2px 8px;
    border-radius: 10px;
  }
  .swarm-card-header p {
    font-size: 13px;
    color: var(--gray-6);
  }

  .swarm-card-body { padding: 24px; }

  .config-panel {
    display: flex;
    gap: 20px;
    align-items: flex-end;
    flex-wrap: wrap;
  }
  .config-field { flex: 1; min-width: 130px; }
  .config-field label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--gray-6);
    margin-bottom: 6px;
  }
  .config-field input[type="number"] {
    width: 100%;
    padding: 9px 12px;
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    font-family: inherit;
    font-size: 14px;
    color: var(--gray-8);
    background: var(--gray-0);
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .config-field input[type="number"]:focus {
    border-color: var(--cf-orange);
    box-shadow: 0 0 0 3px var(--cf-orange-ring);
  }
  .config-cost {
    min-width: 120px;
    padding-bottom: 1px;
  }
  .config-cost .cost-value {
    font-size: 18px;
    font-weight: 700;
    color: var(--cf-orange);
  }
  .config-cost .cost-label {
    font-size: 11px;
    color: var(--gray-5);
  }
  .config-actions {
    display: flex;
    gap: 8px;
    padding-bottom: 1px;
  }

  /* ── Stats Grid ── */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-top: 20px;
    display: none;
  }
  .stats-grid.visible { display: grid; }
  .stat-card {
    background: var(--gray-1);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 16px;
    text-align: center;
  }
  .stat-card .val {
    font-size: 24px;
    font-weight: 700;
    color: var(--cf-orange);
    font-variant-numeric: tabular-nums;
  }
  .stat-card .lbl {
    font-size: 11px;
    color: var(--gray-5);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin-top: 2px;
    font-weight: 500;
  }

  /* ── Activity Log ── */
  .activity-log {
    background: var(--gray-1);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 14px 16px;
    max-height: 280px;
    overflow-y: auto;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    margin-top: 16px;
    display: none;
  }
  .activity-log.visible { display: block; }
  .activity-log .entry {
    padding: 4px 0;
    border-bottom: 1px solid var(--gray-2);
    display: flex;
    gap: 8px;
    align-items: baseline;
    line-height: 1.5;
  }
  .activity-log .entry .msg { flex: 1; }
  .activity-log .entry .tx-col { flex-shrink: 0; }
  .activity-log .entry:last-child { border-bottom: none; }
  .activity-log .agent-tag {
    display: inline-block;
    background: var(--cf-orange-light);
    color: var(--cf-orange);
    font-size: 10px;
    font-weight: 600;
    padding: 1px 7px;
    border-radius: 8px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .activity-log .ok { color: var(--success); }
  .activity-log .err { color: var(--danger); }

  /* ── Agent Lanes ── */
  .lanes-container {
    margin-top: 16px;
    display: none;
  }
  .lanes-container.visible { display: block; }

  .lanes-grid {
    display: grid;
    gap: 12px;
  }

  .agent-lane {
    background: var(--gray-0);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
    box-shadow: var(--shadow-sm);
  }

  .lane-header {
    padding: 12px 14px;
    border-bottom: 1px solid var(--border);
    background: var(--gray-1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .lane-agent-name {
    font-size: 13px;
    font-weight: 700;
    color: var(--gray-9);
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .lane-index {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--cf-orange-light);
    color: var(--cf-orange);
    font-size: 11px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .lane-wallet {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--gray-5);
  }

  .lane-status {
    padding: 10px 14px;
    border-bottom: 1px solid var(--gray-2);
    min-height: 56px;
  }

  .lane-status-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 12px;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    transition: background 0.2s, color 0.2s;
  }
  .lane-status-badge.idle { background: var(--gray-2); color: var(--gray-5); }
  .lane-status-badge.signing { background: var(--warning-bg); color: var(--warning); }
  .lane-status-badge.settling { background: var(--cf-orange-light); color: var(--cf-orange); }
  .lane-status-badge.crawling { background: #eff6ff; color: var(--info); }
  .lane-status-badge.done { background: var(--success-bg); color: var(--success); }
  .lane-status-badge.error { background: var(--danger-bg); color: var(--danger); }

  .lane-status-badge .badge-dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
  }
  .lane-status-badge .badge-spinner {
    display: inline-block;
    width: 10px;
    height: 10px;
    border: 1.5px solid currentColor;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    flex-shrink: 0;
  }

  .lane-current-url {
    margin-top: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--gray-6);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .lane-body {
    flex: 1;
    overflow-y: auto;
    max-height: 400px;
    padding: 8px;
  }

  .lane-crawl-card {
    background: var(--gray-1);
    border: 1px solid var(--gray-2);
    border-radius: var(--radius-sm);
    padding: 10px 12px;
    margin-bottom: 6px;
    font-size: 12px;
  }
  .lane-crawl-card.is-error { border-left: 3px solid var(--danger); }

  .crawl-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .crawl-card-title {
    font-weight: 600;
    color: var(--gray-8);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: 1;
    min-width: 0;
  }
  .crawl-card-cost {
    font-size: 11px;
    color: var(--success);
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .crawl-card-meta {
    margin-top: 4px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: var(--gray-5);
  }
  .crawl-card-meta a {
    color: var(--cf-orange);
    text-decoration: none;
  }
  .crawl-card-meta a:hover { text-decoration: underline; }

  .view-toggle {
    background: none;
    border: none;
    font-family: inherit;
    font-size: 11px;
    color: var(--cf-orange);
    cursor: pointer;
    padding: 0;
    font-weight: 500;
    flex-shrink: 0;
  }
  .view-toggle:hover { text-decoration: underline; }

  .crawl-card-content {
    display: none;
    margin-top: 8px;
    background: var(--gray-0);
    border: 1px solid var(--gray-2);
    border-radius: var(--radius-sm);
    padding: 10px 12px;
    font-size: 12px;
    line-height: 1.6;
    color: var(--gray-7);
    max-height: 200px;
    overflow-y: auto;
    word-break: break-word;
  }
  .crawl-card-content.expanded { display: block; }
  .crawl-card-content h1 { font-size: 15px; margin: 8px 0 4px; color: var(--gray-9); }
  .crawl-card-content h2 { font-size: 13px; margin: 6px 0 3px; color: var(--gray-9); }
  .crawl-card-content h3 { font-size: 12px; margin: 4px 0 2px; color: var(--gray-9); }
  .crawl-card-content p { margin: 4px 0; }
  .crawl-card-content a { color: var(--cf-orange); }
  .crawl-card-content code { background: var(--gray-2); padding: 1px 4px; border-radius: 2px; font-size: 11px; }

  .lane-counter {
    font-size: 11px;
    color: var(--gray-5);
    padding: 6px 14px;
    border-top: 1px solid var(--gray-2);
    text-align: center;
    font-weight: 500;
  }

  /* ── Footer ── */
  .page-footer {
    padding: 32px 0 20px;
    font-size: 12px;
    color: var(--gray-4);
    text-align: center;
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .sidebar {
      transform: translateX(-100%);
    }
    body.sidebar-open .sidebar {
      transform: translateX(0);
    }
    body.sidebar-open .sidebar-overlay {
      display: block;
    }
    html, body { overflow-x: hidden; }
    .hamburger { display: flex; }
    .main-content { margin-left: 0; }
    .page-content { padding: 20px 16px; }
    .top-bar { padding: 0 12px; }
    .config-panel { flex-direction: column; align-items: stretch; }

    .top-bar-right { min-width: 0; gap: 8px; }
    .wallet-pill .address,
    .wallet-pill .divider { display: none; }
    .wallet-pill { padding: 5px 10px; }
    #connectBtn { padding: 6px 12px; font-size: 12px; }

    .search-container .search-btn { padding: 0 18px; font-size: 13px; }

    .stats-grid.visible { grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .stat-card { padding: 12px 8px; }
    .stat-card .val { font-size: 20px; }

    .swarm-card-header { padding: 16px; }
    .swarm-card-body { padding: 16px; }

    .result-section-header { flex-wrap: wrap; padding: 12px 16px; }
    .result-section-header .meta-right {
      flex-basis: 100%;
      padding-left: 22px;
      margin-top: 4px;
    }
    .result-section-body { padding: 0 16px 16px; }

    .activity-log { padding: 10px 12px; }
    .activity-log .entry {
      flex-wrap: wrap;
      gap: 4px 8px;
      padding: 5px 0;
    }
    .activity-log .entry::before {
      content: '';
      flex-basis: 100%;
      height: 0;
      order: 2;
    }
    .activity-log .entry .msg {
      flex: 1;
      order: 3;
    }
    .activity-log .entry .tx-col {
      order: 4;
    }

    .lanes-grid { grid-template-columns: 1fr; }
    .lane-body { max-height: 250px; }
    .lanes-grid { grid-template-columns: 1fr !important; }

    .section-divider { margin: 32px 0 20px; }
    .stats-grid { margin-top: 14px; }

    .config-actions { width: 100%; }
    .config-actions .btn-primary,
    .config-actions .btn-danger { flex: 1; }
  }
</style>
</head>
<body>
<div class="app-layout">
  <!-- Sidebar -->
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-brand">
      <div class="logo-row">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="6" fill="#f6821f"/>
          <path d="M6 8h16v2H6zM6 13h12v2H6zM6 18h14v2H6z" fill="#fff" opacity="0.95"/>
        </svg>
        <span class="wordmark">Web Crawl</span>
      </div>
      <div class="tagline">Crawl any website, pay per page</div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section-label">Tools</div>
      <a href="#crawl" class="active" data-section="crawl" onclick="navTo(event, 'crawl')">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242.156a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/></svg>
        Crawl
      </a>
      <a href="#swarm" data-section="swarm" onclick="navTo(event, 'swarm')">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a2 2 0 0 1 2 2v1H6V3a2 2 0 0 1 2-2zm3 3V3a3 3 0 0 0-6 0v1H3.5A1.5 1.5 0 0 0 2 5.5v8A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 12.5 4H11zM8 10a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>
        Swarm Demo
      </a>
      <a href="#api" data-section="api" onclick="navTo(event, 'api')">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M6 12.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5zM3 8.062C3 6.76 4.235 5.765 5.53 5.886a26.58 26.58 0 0 0 4.94 0C11.765 5.765 13 6.76 13 8.062v1.157a.933.933 0 0 1-.765.935c-.845.147-2.34.346-4.235.346-1.895 0-3.39-.2-4.235-.346A.933.933 0 0 1 3 9.219V8.062zm4.542-.827a.25.25 0 0 0-.217.068l-.92.9a25.11 25.11 0 0 1-2.905-.272V8.062c0-.663.627-1.21 1.427-1.129a27.7 27.7 0 0 0 5.146 0c.8-.081 1.427.466 1.427 1.129v.869a25.11 25.11 0 0 1-2.905.272l-.92-.9a.25.25 0 0 0-.133-.068z"/></svg>
        API Reference
      </a>
      <div class="nav-section-label">Resources</div>
      <a href="https://docs.radiustech.xyz" target="_blank">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4.715 6.542L3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 6.5h-1.17a2 2 0 0 1-.283.293l-1.828 1.828A1 1 0 1 1 3.89 7.243L5.3 5.831a3.01 3.01 0 0 0-.586.711zm6.57 2.916l1.372-1.372a3 3 0 1 0-4.243-4.243L6.586 5.671A3 3 0 0 0 7.414 9.5h1.17a2 2 0 0 1 .283-.293l1.828-1.828a1 1 0 1 1 1.414 1.414l-1.41 1.411a3.01 3.01 0 0 0 .586-.711z"/></svg>
        API Docs
      </a>
    </nav>

    <div class="sidebar-footer">
      <div class="network-indicator">
        <span class="dot"></span>
        Radius Network
      </div>
      <div class="protocol-badge">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M5 0L0 3v4l5 3 5-3V3L5 0zM5 1.2l3.5 2.1v2.4L5 7.8 1.5 5.7V3.3L5 1.2z"/></svg>
        x402 Protocol
      </div>
    </div>
  </aside>

  <!-- Sidebar overlay (mobile) -->
  <div class="sidebar-overlay" onclick="closeSidebar()"></div>

  <!-- Main -->
  <main class="main-content">
    <header class="top-bar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="hamburger" onclick="toggleSidebar()">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M3 5h14a1 1 0 110 2H3a1 1 0 010-2zm0 4h14a1 1 0 110 2H3a1 1 0 010-2zm0 4h14a1 1 0 110 2H3a1 1 0 010-2z"/></svg>
        </button>
        <div class="breadcrumb">Tools &rsaquo; <strong>Crawl</strong></div>
      </div>
      <div class="top-bar-right">
        <div class="wallet-pill" id="walletInfo">
          <span class="status-dot"></span>
          <span class="address" id="walletAddr"></span>
          <span class="divider"></span>
          <span class="balance" id="walletBal">&mdash; SBC</span>
        </div>
        <button class="btn-outline-orange" id="connectBtn" onclick="connectWallet()">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M12.136.326A1.5 1.5 0 0 1 14 1.78V3h.5A1.5 1.5 0 0 1 16 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 13.5v-9A1.5 1.5 0 0 1 1.5 3H9V1.78a1.5 1.5 0 0 1 1.136-1.454l2-0.5zM11 3h2V1.78l-2 .5V3zM1.5 4a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-13zm10 3.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/></svg>
          Connect Wallet
        </button>
      </div>
    </header>

    <div class="page-content">
      <!-- Page Header -->
      <div class="page-header" id="crawl">
        <h1>Crawl</h1>
        <p class="description">Crawl any website and extract its content as markdown or HTML. Powered by x402 micropayments &mdash; no API key, no signup, pay only for what you use.</p>
        <div class="page-header-badges">
          <div class="pricing-badge">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="var(--cf-orange)"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5" fill="none"/><text x="8" y="12" text-anchor="middle" font-size="10" fill="currentColor" font-weight="700">$</text></svg>
            <span class="amount">$0.01</span> per crawl
          </div>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-container">
        <div class="search-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242.156a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/></svg>
        </div>
        <input type="text" id="urlInput" value="https://www.radiustech.xyz/" placeholder="Enter a URL to crawl (e.g. https://www.radiustech.xyz)" />
        <button class="search-btn" id="queryBtn" onclick="runQuery()">Crawl</button>
      </div>

      <!-- Advanced Options -->
      <div class="advanced-toggle" onclick="document.getElementById('advancedOpts').classList.toggle('open'); this.querySelector('span').textContent = document.getElementById('advancedOpts').classList.contains('open') ? '&#9660;' : '&#9654;';">
        <span>&#9654;</span> Advanced options
      </div>
      <div class="advanced-opts" id="advancedOpts">
        <label style="display:flex;align-items:center;gap:6px;">
          Format:
          <select id="formatSelect">
            <option value="markdown" selected>Markdown</option>
            <option value="html">HTML</option>
          </select>
        </label>
        <label style="display:flex;align-items:center;gap:6px;">
          <input type="checkbox" id="renderToggle" /> Render JavaScript (slower)
        </label>
      </div>

      <div class="status-msg" id="queryStatus"></div>

      <!-- Result Card -->
      <div class="result-card" id="queryResult">
        <!-- Page Content Section -->
        <div class="result-section">
          <div class="result-section-header open" onclick="toggleSection('pageContent')">
            <h3>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--gray-5)" class="chevron" id="chevron-pageContent" style="transform:rotate(90deg)"><path d="M5 1l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Page Content
            </h3>
          </div>
          <div class="result-section-body open" id="section-pageContent">
            <div class="tab-bar">
              <button class="active" onclick="switchTab('preview')">Preview</button>
              <button onclick="switchTab('raw')">Raw Markdown</button>
            </div>
            <div class="md-preview" id="mdPreview"></div>
            <div class="md-raw" id="mdRaw"></div>
          </div>
        </div>

        <!-- Page Metadata Section -->
        <div class="result-section">
          <div class="result-section-header" onclick="toggleSection('pageMeta')">
            <h3>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--gray-5)" class="chevron" id="chevron-pageMeta"><path d="M5 1l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Page Metadata
            </h3>
          </div>
          <div class="result-section-body" id="section-pageMeta">
            <table class="kv-table" id="metaTable"></table>
          </div>
        </div>

        <!-- Payment Details Section -->
        <div class="result-section">
          <div class="result-section-header" onclick="toggleSection('payment')">
            <h3>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--gray-5)" class="chevron" id="chevron-payment"><path d="M5 1l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Payment Details
            </h3>
            <div class="meta-right" id="paymentMeta"></div>
          </div>
          <div class="result-section-body" id="section-payment">
            <table class="kv-table" id="paymentTable"></table>
          </div>
        </div>

        <!-- Raw JSON Section -->
        <div class="result-section">
          <div class="result-section-header" onclick="toggleSection('rawJson')">
            <h3>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--gray-5)" class="chevron" id="chevron-rawJson"><path d="M5 1l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Raw JSON
            </h3>
          </div>
          <div class="result-section-body" id="section-rawJson">
            <div class="code-block">
              <button class="copy-btn" onclick="copyJson()">Copy</button>
              <code id="queryJson"></code>
            </div>
            <div class="code-block" style="margin-top:10px;">
              <button class="copy-btn" onclick="copyCurl()">Copy</button>
              <code id="curlCmd" style="font-size:11px;"></code>
            </div>
          </div>
        </div>
      </div>

      <!-- Swarm Section -->
      <div class="section-divider" id="swarm">Swarm Demo</div>

      <div class="swarm-card">
        <div class="swarm-card-header">
          <h2>
            Crawl Swarm
            <span class="badge-advanced">Advanced</span>
          </h2>
          <p>Launch multiple agents that crawl random websites in parallel, each paying $0.01 per page via x402.</p>
        </div>
        <div class="swarm-card-body">
          <div class="config-panel">
            <div class="config-field">
              <label>Agents</label>
              <input type="number" id="swarmAgents" value="3" min="1" max="10" onchange="updateCost()" oninput="updateCost()" />
            </div>
            <div class="config-field">
              <label>Crawls / Agent</label>
              <input type="number" id="swarmCount" value="3" min="1" max="10" onchange="updateCost()" oninput="updateCost()" />
            </div>
            <div class="config-cost">
              <div class="cost-value" id="swarmCost">0.0900</div>
              <div class="cost-label">SBC estimated</div>
            </div>
            <div class="config-actions">
              <button class="btn-primary" id="swarmBtn" onclick="launchSwarm()">Launch Swarm</button>
              <button class="btn-danger" id="swarmStop" style="display:none" onclick="stopSwarm()">Stop</button>
            </div>
          </div>

          <div class="status-msg" id="swarmStatus" style="margin-top:14px;"></div>

          <div class="stats-grid" id="swarmStats">
            <div class="stat-card"><div class="val" id="statTotal">0</div><div class="lbl">Total Crawls</div></div>
            <div class="stat-card"><div class="val" id="statSpent">0</div><div class="lbl">SBC Spent</div></div>
            <div class="stat-card"><div class="val" id="statRps">0</div><div class="lbl">Crawls/sec</div></div>
          </div>

          <div class="lanes-container" id="lanesContainer">
            <div class="lanes-grid" id="lanesGrid"></div>
          </div>
        </div>
      </div>

      <!-- API Reference Section -->
      <div class="section-divider" id="api">API Reference</div>

      <div class="swarm-card">
        <div class="swarm-card-header">
          <h2>Endpoint</h2>
          <p>No API key or signup required. Pay per request with x402 micropayments.</p>
        </div>
        <div class="swarm-card-body" style="display:flex;flex-direction:column;gap:20px;">
          <div>
            <div style="font-size:12px;font-weight:600;color:var(--gray-6);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">Request</div>
            <div class="code-block">
              <button class="copy-btn" onclick="copyApiExample()">Copy</button>
              <code id="apiExample" style="white-space:pre-wrap;font-size:12px;line-height:1.6;">POST /api/crawl
Content-Type: application/json
X-Payment: &lt;base64-encoded x402 payment&gt;

{
  "url": "https://example.com",
  "formats": ["markdown"],
  "render": false
}</code>
            </div>
          </div>

          <div>
            <div style="font-size:12px;font-weight:600;color:var(--gray-6);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">x402 Flow</div>
            <table class="kv-table">
              <tr><td style="width:30px;padding-right:8px;color:var(--cf-orange);font-weight:700;">1</td><td><strong>Discover price</strong> &mdash; POST without <code>X-Payment</code> header. Server returns <code>402</code> with payment requirements.</td></tr>
              <tr><td style="width:30px;padding-right:8px;color:var(--cf-orange);font-weight:700;">2</td><td><strong>Sign permit</strong> &mdash; Sign an EIP-2612 permit for <code>$0.01 SBC</code> on Radius (chain 723) granting the settlement wallet a one-time allowance.</td></tr>
              <tr><td style="width:30px;padding-right:8px;color:var(--cf-orange);font-weight:700;">3</td><td><strong>Pay &amp; crawl</strong> &mdash; Re-send the POST with a base64 <code>X-Payment</code> header containing the signed permit. Server settles on-chain, then returns crawled content.</td></tr>
            </table>
            <p style="font-size:12px;color:var(--gray-5);margin:8px 0 0;">Note: If payment settles but the crawl fails, the payment is non-refundable.</p>
          </div>

          <div>
            <div style="font-size:12px;font-weight:600;color:var(--gray-6);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">Quick Test (no payment)</div>
            <div class="code-block">
              <button class="copy-btn" onclick="copyCurlTest()">Copy</button>
              <code id="curlTest" style="white-space:pre-wrap;font-size:12px;line-height:1.6;"></code>
            </div>
          </div>

          <div>
            <div style="font-size:12px;font-weight:600;color:var(--gray-6);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">Response (200)</div>
            <div class="code-block">
              <code style="white-space:pre-wrap;font-size:12px;line-height:1.6;">{
  "url": "https://example.com",
  "status": "completed",
  "title": "Example Domain",
  "markdown": "# Example Domain\\n...",
  "html": "&lt;html&gt;...&lt;/html&gt;",
  "metadata": { "status": 200, "title": "Example Domain" },
  "request_cost": "$0.01",
  "settlement_network": "Radius",
  "settlement_time_ms": 1234,
  "tx_hash": "0x..."
}</code>
            </div>
          </div>

          <div>
            <div style="font-size:12px;font-weight:600;color:var(--gray-6);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">Details</div>
            <table class="kv-table">
              <tr><td>Network</td><td>Radius (EIP-155 chain 723)</td></tr>
              <tr><td>Token</td><td><a href="https://network.radiustech.xyz/address/0x33ad9e4bd16b69b5bfded37d8b5d9ff9aba014fb" target="_blank" style="color:var(--cf-orange);"><code style="font-size:11px;word-break:break-all;">0x33ad9e4bd16b69b5bfded37d8b5d9ff9aba014fb</code></a> &mdash; SBC (6 decimals)</td></tr>
              <tr><td>Cost</td><td>10,000 units = $0.01 per crawl</td></tr>
              <tr><td>Payment Method</td><td>ERC-2612 permit (gasless for payer)</td></tr>
              <tr><td>Settlement</td><td><a href="https://network.radiustech.xyz/address/${settlementAddress}" target="_blank" style="color:var(--cf-orange);"><code style="font-size:11px;word-break:break-all;">${settlementAddress}</code></a></td></tr>
              <tr><td>Receives funds</td><td><a href="https://network.radiustech.xyz/address/${paymentAddress}" target="_blank" style="color:var(--cf-orange);"><code style="font-size:11px;word-break:break-all;">${paymentAddress}</code></a></td></tr>
              <tr><td>Health check</td><td><code>GET /api/health</code></td></tr>
            </table>
          </div>
        </div>
      </div>

      <div class="page-footer">Powered by Radius Network &middot; x402 Protocol</div>
    </div>
  </main>
</div>

<script type="module">
import { createPublicClient, createWalletClient, http, encodeFunctionData, decodeFunctionResult, custom, defineChain } from 'https://esm.sh/viem';
import { privateKeyToAccount } from 'https://esm.sh/viem/accounts';

const PAYMENT_ADDRESS = '${paymentAddress}';
const FACILITATOR_ADDRESS = '${settlementAddress}';
const TOKEN_ADDRESS = '0x33ad9e4bd16b69b5bfded37d8b5d9ff9aba014fb';
const RADIUS_RPC = 'https://rpc.radiustech.xyz/cebu04iqsbb2xhuklnlnj68amqfukg8ayl32tuwga9ldsuf2';
const BATCH_CONTRACT = '0x71e14b65a8305a9a95a675abccb993f929b53885';
const AMOUNT = '10000';

// Populate curl Quick Test with resolved origin
{
  const bs = String.fromCharCode(92);
  const q = String.fromCharCode(39);
  document.getElementById('curlTest').textContent =
    'curl -X POST ' + window.location.origin + '/api/crawl ' + bs + '\\n' +
    '  -H "Content-Type: application/json" ' + bs + '\\n' +
    '  -d ' + q + '{"url":"https://example.com"}' + q;
}

const radius = defineChain({
  id: 723,
  name: 'Radius',
  nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: [RADIUS_RPC] } },
});

const publicClient = createPublicClient({ chain: radius, transport: http(RADIUS_RPC) });

const balanceOfData = (addr) => encodeFunctionData({ abi: [{ name: 'balanceOf', type: 'function', inputs: [{ name: 'account', type: 'address' }], outputs: [{ name: '', type: 'uint256' }], stateMutability: 'view' }], functionName: 'balanceOf', args: [addr] });
const noncesData = (addr) => encodeFunctionData({ abi: [{ name: 'nonces', type: 'function', inputs: [{ name: 'owner', type: 'address' }], outputs: [{ name: '', type: 'uint256' }], stateMutability: 'view' }], functionName: 'nonces', args: [addr] });
const decodeUint = (data) => decodeFunctionResult({ abi: [{ name: 'x', type: 'function', inputs: [], outputs: [{ name: '', type: 'uint256' }], stateMutability: 'view' }], functionName: 'x', data });

async function getNonce(addr) {
  const data = await publicClient.call({ to: TOKEN_ADDRESS, data: noncesData(addr) });
  return decodeUint(data.data);
}

async function getBalance(addr) {
  const data = await publicClient.call({ to: TOKEN_ADDRESS, data: balanceOfData(addr) });
  return decodeUint(data.data);
}

const permitTypes = {
  Permit: [
    { name: 'owner', type: 'address' },
    { name: 'spender', type: 'address' },
    { name: 'value', type: 'uint256' },
    { name: 'nonce', type: 'uint256' },
    { name: 'deadline', type: 'uint256' },
  ]
};
const permitDomain = {
  name: 'Stable Coin',
  version: '1',
  chainId: 723,
  verifyingContract: TOKEN_ADDRESS,
};

let connectedAddress = null;
let swarmRunning = false;

// ── Sidebar / Nav ──

window.toggleSidebar = function() {
  document.body.classList.toggle('sidebar-open');
};
window.closeSidebar = function() {
  document.body.classList.remove('sidebar-open');
};
window.navTo = function(e, section) {
  e.preventDefault();
  document.querySelectorAll('.sidebar-nav a[data-section]').forEach(a => a.classList.remove('active'));
  e.currentTarget.classList.add('active');
  const el = document.getElementById(section);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  closeSidebar();
};

// ── Collapsible sections ──

window.toggleSection = function(id) {
  const body = document.getElementById('section-' + id);
  const chevron = document.getElementById('chevron-' + id);
  const header = chevron?.closest('.result-section-header');
  if (body && chevron) {
    const isOpen = body.classList.contains('open');
    if (isOpen) {
      body.classList.remove('open');
      chevron.style.transform = 'rotate(0deg)';
      header?.classList.remove('open');
    } else {
      body.classList.add('open');
      chevron.style.transform = 'rotate(90deg)';
      header?.classList.add('open');
    }
  }
};

// ── Tab switcher ──

window.switchTab = function(tab) {
  const btns = document.querySelectorAll('.tab-bar button');
  btns.forEach(b => b.classList.remove('active'));
  if (tab === 'preview') {
    btns[0].classList.add('active');
    document.getElementById('mdPreview').style.display = '';
    document.getElementById('mdRaw').style.display = 'none';
  } else {
    btns[1].classList.add('active');
    document.getElementById('mdPreview').style.display = 'none';
    document.getElementById('mdRaw').style.display = 'block';
  }
};

// ── Simple markdown to HTML ──

function renderMarkdown(md) {
  if (!md) return '<em style="color:var(--gray-5)">No content returned</em>';
  let html = md
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\\*\\*(.+?)\\*\\*/g, '<strong>$1</strong>')
    .replace(/\\*(.+?)\\*/g, '<em>$1</em>')
    .replace(/\`([^\`]+)\`/g, '<code>$1</code>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^\\d+\\. (.+)$/gm, '<li>$1</li>')
    .replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g, '<a href="$2" target="_blank">$1</a>')
    .replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/\\n{2,}/g, '</p><p>')
    .replace(/\\n/g, '<br>');
  return '<p>' + html + '</p>';
}

// ── Wallet Connection ──

window.connectWallet = async function() {
  if (!window.ethereum) { alert('MetaMask not found'); return; }
  const btn = document.getElementById('connectBtn');
  btn.disabled = true;
  btn.textContent = 'Connecting...';

  try {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    connectedAddress = accounts[0];

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x2d3' }],
      });
    } catch (switchErr) {
      if (switchErr.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x2d3',
            chainName: 'Radius',
            nativeCurrency: { name: 'RUSD', symbol: 'RUSD', decimals: 18 },
            rpcUrls: [RADIUS_RPC],
            blockExplorerUrls: ['https://network.radiustech.xyz'],
          }],
        });
      }
    }

    window.walletClient = createWalletClient({
      chain: radius,
      transport: custom(window.ethereum),
    });

    const short = connectedAddress.slice(0, 6) + '...' + connectedAddress.slice(-4);
    document.getElementById('walletAddr').textContent = short;
    document.getElementById('walletInfo').classList.add('visible');
    btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M12.136.326A1.5 1.5 0 0 1 14 1.78V3h.5A1.5 1.5 0 0 1 16 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 13.5v-9A1.5 1.5 0 0 1 1.5 3H9V1.78a1.5 1.5 0 0 1 1.136-1.454l2-0.5zM11 3h2V1.78l-2 .5V3zM1.5 4a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-13zm10 3.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/></svg> Connected';
    btn.style.borderColor = 'var(--success)';
    btn.style.color = 'var(--success)';

    try {
      const bal = await getBalance(connectedAddress);
      const formatted = (Number(bal) / 1e6).toFixed(4);
      document.getElementById('walletBal').textContent = formatted + ' SBC';
    } catch (e) {
      document.getElementById('walletBal').textContent = '— SBC';
    }
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M12.136.326A1.5 1.5 0 0 1 14 1.78V3h.5A1.5 1.5 0 0 1 16 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 13.5v-9A1.5 1.5 0 0 1 1.5 3H9V1.78a1.5 1.5 0 0 1 1.136-1.454l2-0.5zM11 3h2V1.78l-2 .5V3zM1.5 4a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-13zm10 3.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/></svg> Connect Wallet';
    console.error(err);
  }
};

// ── Manual Query ──

window.runQuery = async function() {
  if (!connectedAddress) { connectWallet(); return; }
  const targetUrl = document.getElementById('urlInput').value.trim();
  if (!targetUrl) return;
  const statusEl = document.getElementById('queryStatus');
  const resultEl = document.getElementById('queryResult');
  const queryBtn = document.getElementById('queryBtn');
  queryBtn.disabled = true;
  statusEl.className = 'status-msg';
  statusEl.innerHTML = '<span class="spinner"></span>Requesting payment terms...';
  resultEl.classList.remove('visible');

  const t0 = Date.now();
  try {
    const format = document.getElementById('formatSelect').value;
    const render = document.getElementById('renderToggle').checked;

    // Step 1: POST without payment to get 402
    const res402 = await fetch('/api/crawl', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: targetUrl, formats: [format], render }),
    });
    if (res402.status !== 402) throw new Error('Expected 402, got ' + res402.status);
    const body402 = await res402.json();
    const req = body402.accepts[0];

    statusEl.innerHTML = '<span class="spinner"></span>Signing permit...';

    // Step 2: Sign permit
    const nonce = await getNonce(connectedAddress);
    const deadline = BigInt(Math.floor(Date.now() / 1000) + 300);

    const typedData = JSON.stringify({
      types: {
        EIP712Domain: [
          { name: 'name', type: 'string' },
          { name: 'version', type: 'string' },
          { name: 'chainId', type: 'uint256' },
          { name: 'verifyingContract', type: 'address' },
        ],
        ...permitTypes
      },
      primaryType: 'Permit',
      domain: permitDomain,
      message: {
        owner: connectedAddress,
        spender: FACILITATOR_ADDRESS,
        value: req.maxAmountRequired.toString(),
        nonce: nonce.toString(),
        deadline: deadline.toString(),
      },
    });

    const signature = await window.ethereum.request({
      method: 'eth_signTypedData_v4',
      params: [connectedAddress, typedData],
    });

    statusEl.innerHTML = '<span class="spinner"></span>Settling payment &amp; crawling page...';

    // Step 3: POST with payment
    const paymentPayload = {
      x402Version: 2,
      resource: window.location.origin + '/api/crawl',
      accepted: { scheme: 'exact', network: 'eip155:723' },
      payload: {
        signature: signature,
        authorization: {
          from: connectedAddress,
          to: FACILITATOR_ADDRESS,
          value: req.maxAmountRequired.toString(),
          validAfter: '0',
          validBefore: deadline.toString(),
          nonce: nonce.toString(),
        }
      }
    };
    const xPayment = btoa(JSON.stringify(paymentPayload));

    const res = await fetch('/api/crawl', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Payment': xPayment,
      },
      body: JSON.stringify({ url: targetUrl, formats: [format], render }),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error('Request failed (' + res.status + '): ' + errText);
    }
    const data = await res.json();
    const elapsed = Date.now() - t0;

    // Render result
    // Page Content
    document.getElementById('mdPreview').innerHTML = renderMarkdown(data.markdown);
    document.getElementById('mdRaw').textContent = data.markdown || '(no markdown content)';
    switchTab('preview');

    // Page Metadata
    document.getElementById('metaTable').innerHTML =
      '<tr><td>URL</td><td><a href="' + escHtml(data.url || targetUrl) + '" target="_blank">' + escHtml(data.url || targetUrl) + '</a></td></tr>' +
      '<tr><td>Title</td><td>' + escHtml(data.title || '—') + '</td></tr>' +
      '<tr><td>HTTP Status</td><td>' + escHtml(data.metadata?.status || '—') + '</td></tr>';

    // Payment Details
    document.getElementById('paymentMeta').innerHTML = '$0.01 &middot; ' + (data.settlement_time_ms || '—') + 'ms';
    document.getElementById('paymentTable').innerHTML =
      '<tr><td>Cost</td><td>$0.01 SBC</td></tr>' +
      '<tr><td>Settlement Network</td><td>Radius</td></tr>' +
      '<tr><td>Settlement Time</td><td>' + (data.settlement_time_ms || '—') + ' ms</td></tr>' +
      '<tr><td>Transaction</td><td><a href="https://network.radiustech.xyz/tx/' + (data.tx_hash || '') + '" target="_blank">' + (data.tx_hash ? data.tx_hash.slice(0, 16) + '...' : '—') + '</a></td></tr>' +
      '<tr><td>Protocol</td><td>x402 v2</td></tr>';

    // Raw JSON
    document.getElementById('queryJson').innerHTML = syntaxHighlight(data);

    // Curl command
    document.getElementById('curlCmd').textContent =
      'curl -X POST ' + window.location.origin + '/api/crawl \\\\\\n' +
      '  -H "Content-Type: application/json" \\\\\\n' +
      '  -H "X-Payment: ' + xPayment.slice(0, 30) + '..." \\\\\\n' +
      '  -d \\x27{"url":"' + targetUrl + '","formats":["' + format + '"],"render":' + render + '}\\x27';

    resultEl.classList.add('visible');
    statusEl.textContent = '';

    // Refresh balance
    try {
      const bal = await getBalance(connectedAddress);
      document.getElementById('walletBal').textContent = (Number(bal) / 1e6).toFixed(4) + ' SBC';
    } catch(e) {}

  } catch (err) {
    statusEl.className = 'status-msg error';
    statusEl.textContent = err.message;
    console.error(err);
  } finally {
    queryBtn.disabled = false;
  }
};

function escHtml(s) {
  if (!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

window.copyJson = function() {
  const text = document.getElementById('queryJson').textContent;
  navigator.clipboard.writeText(text);
  const btn = document.querySelector('#section-rawJson .code-block:first-child .copy-btn');
  if (btn) { btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = 'Copy', 1500); }
};

window.copyCurl = function() {
  const text = document.getElementById('curlCmd').textContent;
  navigator.clipboard.writeText(text);
  const btn = document.querySelector('#section-rawJson .code-block:last-child .copy-btn');
  if (btn) { btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = 'Copy', 1500); }
};

window.copyApiExample = function() {
  const text = document.getElementById('apiExample').textContent;
  navigator.clipboard.writeText(text);
  const btn = document.getElementById('apiExample').parentElement.querySelector('.copy-btn');
  if (btn) { btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = 'Copy', 1500); }
};

window.copyCurlTest = function() {
  const text = document.getElementById('curlTest').textContent;
  navigator.clipboard.writeText(text);
  const btn = document.getElementById('curlTest').parentElement.querySelector('.copy-btn');
  if (btn) { btn.textContent = 'Copied!'; setTimeout(() => btn.textContent = 'Copy', 1500); }
};

// ── Swarm Demo ──

let swarmAbort = false;


const transferData = (to, amount) => encodeFunctionData({
  abi: [{ name: 'transfer', type: 'function', inputs: [{ name: 'to', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [{ name: '', type: 'bool' }], stateMutability: 'nonpayable' }],
  functionName: 'transfer',
  args: [to, amount]
});

const approveData = (spender, amount) => encodeFunctionData({
  abi: [{ name: 'approve', type: 'function', inputs: [{ name: 'spender', type: 'address' }, { name: 'amount', type: 'uint256' }], outputs: [{ name: '', type: 'bool' }], stateMutability: 'nonpayable' }],
  functionName: 'approve',
  args: [spender, amount]
});

const batchTransferCallData = (token, recipients, amounts) => encodeFunctionData({
  abi: [{ name: 'batchTransfer', type: 'function', inputs: [{ name: 'token', type: 'address' }, { name: 'recipients', type: 'address[]' }, { name: 'amounts', type: 'uint256[]' }], outputs: [], stateMutability: 'nonpayable' }],
  functionName: 'batchTransfer',
  args: [token, recipients, amounts]
});

async function estimateGasWithFallback(txParams, fallbackGas) {
  try {
    const estimate = await publicClient.estimateGas({
      account: txParams.from,
      to: txParams.to,
      data: txParams.data,
    });
    const gas = '0x' + (estimate + estimate / BigInt(5)).toString(16);
    console.log('Gas estimated:', Number(estimate), '-> with buffer:', gas);
    return gas;
  } catch (e) {
    console.warn('Gas estimation failed, using fallback ' + fallbackGas + ':', e);
    return '0x' + BigInt(fallbackGas).toString(16);
  }
}

window.updateCost = function() {
  const agents = parseInt(document.getElementById('swarmAgents').value) || 1;
  const perAgent = parseInt(document.getElementById('swarmCount').value) || 1;
  const totalUnits = agents * perAgent * 10000;
  const sbc = (totalUnits / 1e6).toFixed(4);
  document.getElementById('swarmCost').textContent = sbc + ' SBC';
};

const URL_POOL = [
  'https://www.radiustech.xyz',
  'https://example.com',
  'https://httpbin.org',
  'https://news.ycombinator.com',
  'https://en.wikipedia.org/wiki/Web_crawler',
  'https://en.wikipedia.org/wiki/Stablecoin',
  'https://en.wikipedia.org/wiki/Micropayment',
  'https://jsonplaceholder.typicode.com',
  'https://www.cloudflare.com',
  'https://blog.cloudflare.com',
  'https://www.mozilla.org',
  'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/402',
  'https://docs.github.com',
  'https://docs.python.org/3/',
  'https://go.dev',
  'https://www.rust-lang.org',
  'https://nodejs.org',
  'https://deno.com',
  'https://www.typescriptlang.org',
  'https://vitejs.dev',
  'https://nextjs.org',
  'https://react.dev',
  'https://svelte.dev',
  'https://htmx.org',
  'https://tailwindcss.com',
  'https://www.sqlite.org',
  'https://redis.io',
  'https://www.postgresql.org',
  'https://stripe.com/docs',
  'https://platform.openai.com/docs',
  'https://docs.anthropic.com',
];

const randomURLs = (count) => {
  const urls = [];
  for (let i = 0; i < count; i++) {
    urls.push(URL_POOL[Math.floor(Math.random() * URL_POOL.length)]);
  }
  return urls;
};

window.launchSwarm = async function() {
  if (!connectedAddress) { connectWallet(); return; }
  const numAgents = Math.min(10, Math.max(1, parseInt(document.getElementById('swarmAgents').value) || 3));
  const perAgent = Math.min(10, Math.max(1, parseInt(document.getElementById('swarmCount').value) || 3));
  const amountPerAgent = BigInt(perAgent) * BigInt(10000);
  const statusEl = document.getElementById('swarmStatus');

  swarmAbort = false;
  statusEl.className = 'status-msg';
  statusEl.innerHTML = '<span class="spinner"></span>Generating ' + numAgents + ' agent wallets...';

  const agents = [];
  for (let i = 0; i < numAgents; i++) {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    const hex = '0x' + Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
    const account = privateKeyToAccount(hex);
    agents.push({ account, key: hex });
  }

  const totalFunding = amountPerAgent * BigInt(numAgents);
  statusEl.innerHTML = '<span class="spinner"></span>Checking balances...';

  const ethBalance = await publicClient.getBalance({ address: connectedAddress });
  const minEthRequired = BigInt(5000000000000000); // 0.005 ETH
  if (ethBalance < minEthRequired) {
    statusEl.className = 'status-msg error';
    statusEl.textContent = 'Insufficient RUSD for gas. Need ~0.005 RUSD, have ' + (Number(ethBalance) / 1e18).toFixed(4) + ' RUSD.';
    return;
  }

  statusEl.innerHTML = '<span class="spinner"></span>Estimating gas...';
  try {
    const approveCallData = approveData(BATCH_CONTRACT, totalFunding);
    const approveGas = await estimateGasWithFallback(
      { from: connectedAddress, to: TOKEN_ADDRESS, data: approveCallData }, 200000
    );
    statusEl.innerHTML = '<span class="spinner"></span>Approving batch funding... Confirm in wallet.';
    const approveTxHash = await window.walletClient.sendTransaction({
      account: connectedAddress,
      to: TOKEN_ADDRESS,
      data: approveCallData,
      gas: BigInt(parseInt(approveGas, 16)),
      chain: radius,
    });
    statusEl.innerHTML = '<span class="spinner"></span>Waiting for approval tx...';
    await waitForTx(approveTxHash);
  } catch (err) {
    statusEl.className = 'status-msg error';
    statusEl.textContent = 'Approval failed: ' + (err.message || err) + (err.txHash ? ' tx: ' + err.txHash : '');
    console.error('Approve error:', err);
    return;
  }

  const recipients = agents.map(a => a.account.address);
  const amounts = agents.map(() => amountPerAgent);
  statusEl.innerHTML = '<span class="spinner"></span>Estimating gas for batch transfer...';
  try {
    const batchCallData = batchTransferCallData(TOKEN_ADDRESS, recipients, amounts);
    const batchGas = await estimateGasWithFallback(
      { from: connectedAddress, to: BATCH_CONTRACT, data: batchCallData }, 200000 + numAgents * 80000
    );
    statusEl.innerHTML = '<span class="spinner"></span>Batch funding ' + numAgents + ' agents... Confirm in wallet.';
    const batchTxHash = await window.walletClient.sendTransaction({
      account: connectedAddress,
      to: BATCH_CONTRACT,
      data: batchCallData,
      gas: BigInt(parseInt(batchGas, 16)),
      chain: radius,
    });
    statusEl.innerHTML = '<span class="spinner"></span>Waiting for batch funding tx...';
    await waitForTx(batchTxHash);
  } catch (err) {
    statusEl.className = 'status-msg error';
    statusEl.textContent = 'Batch funding failed: ' + (err.message || err);
    console.error('Batch funding error:', err);
    return;
  }

  swarmRunning = true;
  document.getElementById('swarmBtn').style.display = 'none';
  document.getElementById('swarmStop').style.display = '';
  document.getElementById('swarmStats').classList.add('visible');
  // Set up agent lanes with dynamic grid sizing
  const lanesContainer = document.getElementById('lanesContainer');
  lanesContainer.classList.add('visible');
  const lanesGrid = document.getElementById('lanesGrid');
  lanesGrid.innerHTML = '';
  lanesGrid.style.gridTemplateColumns = 'repeat(' + numAgents + ', 1fr)';
  var pageContent = document.querySelector('.page-content');
  if (numAgents > 3) {
    pageContent.style.maxWidth = (numAgents * 280) + 'px';
  } else {
    pageContent.style.maxWidth = '';
  }

  agents.forEach(function(agent, idx) {
    const addr = agent.account.address;
    const shortAddr = addr.slice(0, 6) + '...' + addr.slice(-4);
    const lane = document.createElement('div');
    lane.className = 'agent-lane';
    lane.id = 'lane-' + idx;
    lane.innerHTML =
      '<div class="lane-header">' +
        '<span class="lane-agent-name"><span class="lane-index">' + (idx + 1) + '</span> Agent ' + (idx + 1) + '</span>' +
        '<span class="lane-wallet">' + shortAddr + '</span>' +
      '</div>' +
      '<div class="lane-status" id="lane-status-' + idx + '">' +
        '<span class="lane-status-badge idle" id="lane-badge-' + idx + '"><span class="badge-dot"></span> Idle</span>' +
        '<div class="lane-current-url" id="lane-url-' + idx + '"></div>' +
      '</div>' +
      '<div class="lane-body" id="lane-body-' + idx + '"></div>' +
      '<div class="lane-counter" id="lane-counter-' + idx + '">0 / ' + perAgent + ' crawls</div>';
    lanesGrid.appendChild(lane);
  });

  statusEl.innerHTML = '<span class="spinner"></span>Swarm active!';

  let totalReqs = 0, totalSpent = 0;
  const startTime = Date.now();
  const agentCrawlCounts = new Array(numAgents).fill(0);

  function updateStats() {
    document.getElementById('statTotal').textContent = totalReqs;
    document.getElementById('statSpent').textContent = (totalSpent / 1e6).toFixed(4);
    const elapsed = (Date.now() - startTime) / 1000;
    document.getElementById('statRps').textContent = elapsed > 0 ? (totalReqs / elapsed).toFixed(2) : '0';
  }

  function updateLaneStatus(agentIdx, phase, url) {
    const badge = document.getElementById('lane-badge-' + agentIdx);
    const urlEl = document.getElementById('lane-url-' + agentIdx);
    if (!badge || !urlEl) return;

    var cls = 'idle', label = 'Idle', spinning = false;
    if (phase === 'signing')  { cls = 'signing';  label = 'Signing';  spinning = true; }
    if (phase === 'settling') { cls = 'settling'; label = 'Settling'; spinning = true; }
    if (phase === 'crawling') { cls = 'crawling'; label = 'Crawling'; spinning = true; }
    if (phase === 'done')     { cls = 'done';     label = 'Done'; }
    if (phase === 'error')    { cls = 'error';    label = 'Error'; }

    badge.className = 'lane-status-badge ' + cls;
    if (spinning) {
      badge.innerHTML = '<span class="badge-spinner"></span> ' + label;
    } else {
      badge.innerHTML = '<span class="badge-dot"></span> ' + label;
    }

    if (url) {
      var shortUrl = url.length > 40 ? url.slice(0, 37) + '...' : url;
      urlEl.textContent = shortUrl;
      urlEl.title = url;
    } else {
      urlEl.textContent = '';
      urlEl.title = '';
    }
  }

  function appendCrawlCard(agentIdx, url, data) {
    var body = document.getElementById('lane-body-' + agentIdx);
    if (!body) return;

    agentCrawlCounts[agentIdx]++;
    var counter = document.getElementById('lane-counter-' + agentIdx);
    if (counter) counter.textContent = agentCrawlCounts[agentIdx] + ' / ' + perAgent + ' crawls';

    var card = document.createElement('div');
    card.className = 'lane-crawl-card';

    var title = data.title ? escHtml(data.title.slice(0, 50)) : 'Untitled';
    var txLink = data.tx_hash
      ? '<a href="https://network.radiustech.xyz/tx/' + data.tx_hash + '" target="_blank">tx &#8599;</a>'
      : '';
    var cardId = 'cc-' + agentIdx + '-' + agentCrawlCounts[agentIdx];

    card.innerHTML =
      '<div class="crawl-card-header">' +
        '<span class="crawl-card-title" title="' + escHtml(url) + '">' + title + '</span>' +
        '<span class="crawl-card-cost">$0.01</span>' +
      '</div>' +
      '<div class="crawl-card-meta">' +
        txLink +
        (data.markdown ? ' <button class="view-toggle" onclick="toggleCrawlContent(\\x27' + cardId + '\\x27)">view</button>' : '') +
      '</div>' +
      (data.markdown ? '<div class="crawl-card-content" id="' + cardId + '">' + renderMarkdown(data.markdown) + '</div>' : '');

    body.insertBefore(card, body.firstChild);
  }

  function appendErrorCard(agentIdx, url, errorMsg) {
    var body = document.getElementById('lane-body-' + agentIdx);
    if (!body) return;

    var card = document.createElement('div');
    card.className = 'lane-crawl-card is-error';
    var shortUrl = url.length > 40 ? url.slice(0, 37) + '...' : url;
    card.innerHTML =
      '<div class="crawl-card-header">' +
        '<span class="crawl-card-title" title="' + escHtml(url) + '">' + escHtml(shortUrl) + '</span>' +
      '</div>' +
      '<div style="color:var(--danger);font-size:11px;margin-top:2px;word-break:break-word;">' + escHtml(errorMsg.slice(0, 120)) + '</div>';

    body.insertBefore(card, body.firstChild);
  }

  const agentWork = async (agent, agentIdx) => {
    const account = agent.account;
    const urls = randomURLs(perAgent);
    let currentNonce = await getNonce(account.address);

    for (let i = 0; i < urls.length; i++) {
      if (swarmAbort) break;
      const url = urls[i];
      let success = false;

      for (let attempt = 0; attempt < 3 && !success && !swarmAbort; attempt++) {
        try {
          if (attempt > 0) {
            try { currentNonce = await getNonce(account.address); } catch(e) {}
          }

          updateLaneStatus(agentIdx, 'signing', url);

          const deadline = BigInt(Math.floor(Date.now() / 1000) + 300);

          const signature = await account.signTypedData({
            domain: permitDomain,
            types: permitTypes,
            primaryType: 'Permit',
            message: {
              owner: account.address,
              spender: FACILITATOR_ADDRESS,
              value: BigInt(AMOUNT),
              nonce: currentNonce,
              deadline: deadline,
            },
          });

          const paymentPayload = {
            x402Version: 2,
            resource: window.location.origin + '/api/crawl',
            accepted: { scheme: 'exact', network: 'eip155:723' },
            payload: {
              signature: signature,
              authorization: {
                from: account.address,
                to: FACILITATOR_ADDRESS,
                value: AMOUNT,
                validAfter: '0',
                validBefore: deadline.toString(),
                nonce: currentNonce.toString(),
              }
            }
          };
          const xPayment = btoa(JSON.stringify(paymentPayload));

          updateLaneStatus(agentIdx, 'settling', url);

          const res = await fetch('/api/crawl', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Payment': xPayment,
            },
            body: JSON.stringify({ url: url, formats: ['markdown'], render: false }),
          });

          if (!res.ok) {
            if (attempt < 2) {
              await new Promise(r => setTimeout(r, 2000 * Math.pow(2, attempt)));
              continue;
            }
            const errBody = await res.text().catch(() => '');
            throw new Error('HTTP ' + res.status + (errBody ? ': ' + errBody.slice(0, 120) : ''));
          }

          updateLaneStatus(agentIdx, 'crawling', url);

          const data = await res.json();

          currentNonce = currentNonce + BigInt(1);
          success = true;

          totalReqs++;
          totalSpent += 10000;
          updateStats();

          updateLaneStatus(agentIdx, 'done', url);
          appendCrawlCard(agentIdx, url, data);
        } catch (err) {
          if (attempt >= 2) {
            updateLaneStatus(agentIdx, 'error', url);
            appendErrorCard(agentIdx, url, err.message);
            try { currentNonce = await getNonce(account.address); } catch(e) {}
          }
        }
      }
    }
    updateLaneStatus(agentIdx, 'idle', '');
  };

  const promises = agents.map((agent, idx) =>
    new Promise(r => setTimeout(r, idx * 200)).then(() => agentWork(agent, idx))
  );
  await Promise.all(promises);

  swarmRunning = false;
  document.getElementById('swarmBtn').style.display = '';
  document.getElementById('swarmStop').style.display = 'none';
  if (!swarmAbort) {
    statusEl.textContent = 'Swarm complete. ' + totalReqs + ' crawls, ' + (totalSpent / 1e6).toFixed(4) + ' SBC spent.';
    try {
      const bal = await getBalance(connectedAddress);
      document.getElementById('walletBal').textContent = (Number(bal) / 1e6).toFixed(4) + ' SBC';
    } catch(e) {}
  }
};

async function waitForTx(txHash) {
  for (let i = 0; i < 60; i++) {
    const receipt = await publicClient.getTransactionReceipt({ hash: txHash }).catch(() => null);
    if (receipt) {
      if (receipt.status === 'reverted') {
        const err = new Error('Transaction reverted (' + txHash.slice(0, 10) + '...)');
        err.txHash = txHash;
        throw err;
      }
      return receipt;
    }
    await new Promise(r => setTimeout(r, 1000));
  }
  throw new Error('Transaction not confirmed after 60s');
}

window.stopSwarm = function() {
  swarmAbort = true;
  document.getElementById('swarmStatus').textContent = 'Stopping...';
  document.getElementById('swarmBtn').style.display = '';
  document.getElementById('swarmStop').style.display = 'none';
  // Set all lane badges to idle
  document.querySelectorAll('.lane-status-badge').forEach(function(badge) {
    badge.className = 'lane-status-badge idle';
    badge.innerHTML = '<span class="badge-dot"></span> Idle';
  });
  document.querySelectorAll('.lane-current-url').forEach(function(el) {
    el.textContent = '';
  });
};

window.toggleCrawlContent = function(id) {
  var el = document.getElementById(id);
  if (!el) return;
  var isExpanded = el.classList.contains('expanded');
  el.classList.toggle('expanded');
  var btn = el.parentElement.querySelector('.view-toggle');
  if (btn) btn.textContent = isExpanded ? 'view' : 'hide';
};

function syntaxHighlight(obj) {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/("(\\\\u[a-zA-Z0-9]{4}|\\\\[^u]|[^\\\\"])*"(\\s*:)?|\\b(true|false|null)\\b|-?\\d+(?:\\.\\d*)?(?:[eE][+\\-]?\\d+)?)/g, (match) => {
    let cls = 'json-num';
    if (/^"/.test(match)) {
      cls = /:$/.test(match) ? 'json-key' : 'json-str';
    } else if (/true|false/.test(match)) {
      cls = 'json-bool';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return '<span class="' + cls + '">' + match + '</span>';
  });
}
</script>
</body>
</html>`;
}
