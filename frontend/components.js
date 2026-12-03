/* ================================================================
   CYBERBREACH ANALYTICS — SHARED FRONTEND COMPONENTS & CHARTS
   ================================================================ */

window.CB = (() => {
   const API = "https://cyberbreach-analytics-api.onrender.com";
  

  // Crisp Lucide-style 24x24 outline icons (zero-FOUC, offline-safe)
  const ICONS = {
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
    trends: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    predict: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    compare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/></svg>`,
    leaderboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`
  };

  const NAV_ITEMS = [
    { id: "overview", href: "index.html", label: "Overview", icon: ICONS.overview },
    { id: "trends", href: "trends.html", label: "Trends", icon: ICONS.trends },
    { id: "predict", href: "predict.html", label: "Predict Severity", icon: ICONS.predict },
    { id: "advisor", href: "business_advisor.html", label: "Business Risk Advisor", icon: ICONS.shield },
    { id: "search", href: "search.html", label: "Search", icon: ICONS.search },
    { id: "compare", href: "compare.html", label: "Compare", icon: ICONS.compare },
    { id: "leaderboard", href: "leaderboard.html", label: "Breach Ranking", icon: ICONS.leaderboard },
  ];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(n) {
    const num = Number(n);
    return Number.isFinite(num) ? num.toLocaleString() : "0";
  }

  function formatCompact(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return "0";
    if (num >= 1e9) return `${(num / 1e9).toFixed(2).replace(/\.00$/, "")}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
    return String(num);
  }

  function severityBadge(recordsOrLabel) {
    const isLarge =
      typeof recordsOrLabel === "string"
        ? recordsOrLabel.toLowerCase() === "large"
        : Number(recordsOrLabel) > 1_000_000;
    return isLarge
      ? `<span class="badge badge-large">● High / Large</span>`
      : `<span class="badge badge-small">● Contained / Small</span>`;
  }

  async function apiFetch(endpoint, options = {}) {
    const res = await fetch(`${API}${endpoint}`, options);
    if (!res.ok) {
      throw new Error(`API ${res.status}: ${res.statusText || "Request failed"}`);
    }
    return res.json();
  }

  function renderNav(activeId) {
    const root = document.getElementById("navbar-root");
    if (!root) return;

    const linksHtml = NAV_ITEMS.map(
      (item) => `
        <a href="${item.href}" class="nav-link ${item.id === activeId ? "active" : ""}">
          ${item.icon}
          <span>${item.label}</span>
        </a>`
    ).join("");

    root.innerHTML = `
      <header class="nav-shell">
        <nav class="navbar" aria-label="Primary navigation">
          <a href="index.html" class="nav-brand">
            <span class="nav-brand-mark">${ICONS.shield}</span>
            <span>CyberBreach</span>
            <span class="nav-brand-tag">Intel</span>
          </a>

          <div class="nav-links">${linksHtml}</div>

          <div style="display:flex;align-items:center;gap:10px;">
            <div class="nav-status" title="Live FastAPI Threat Intelligence Engine">
              <span class="status-dot"></span>
              <span>API LIVE</span>
            </div>
            <button
              class="nav-toggle"
              id="nav-mobile-btn"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded="false"
            >
              ${ICONS.menu}
            </button>
          </div>
        </nav>

        <div class="nav-mobile-drawer" id="nav-mobile-drawer">
          ${linksHtml}
        </div>
      </header>
    `;

    const btn = document.getElementById("nav-mobile-btn");
    const drawer = document.getElementById("nav-mobile-drawer");
    if (btn && drawer) {
      btn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        btn.innerHTML = isOpen ? ICONS.close : ICONS.menu;
      });
    }
  }

  function renderFooter() {
    const root = document.getElementById("footer-root");
    if (!root) return;

    root.innerHTML = `
      <footer class="site-footer">
        <div class="mono">
          CYBERBREACH ANALYTICS &middot; DATASET 2004&ndash;2021 (295 VERIFIED INCIDENTS)
        </div>
        <div class="footer-links">
          <a href="index.html">Overview</a>
          <a href="trends.html">Threat Landscape</a>
          <a href="predict.html">AI Predictor</a>
          <a href="search.html">Intelligence Search</a>
          <a href="compare.html">Compare</a>
          <a href="leaderboard.html">Breach Ranking</a>
        </div>
      </footer>
    `;
  }

  function stateLoading(message = "Synchronizing threat telemetry...") {
    return `
      <div class="state-box">
        <div class="spinner" aria-hidden="true"></div>
        <div class="state-title">Loading Intelligence</div>
        <div class="state-desc mono">${escapeHtml(message)}</div>
      </div>
    `;
  }

  function stateEmpty(title, desc) {
    return `
      <div class="state-box">
        <div class="state-icon">${ICONS.search}</div>
        <div class="state-title">${escapeHtml(title)}</div>
        <div class="state-desc">${escapeHtml(desc)}</div>
      </div>
    `;
  }

  function stateError(message, retryCallbackName = "") {
    const retryBtn = retryCallbackName
      ? `<button class="btn btn-secondary" style="margin-top:8px;" onclick="${retryCallbackName}()">Retry Connection</button>`
      : "";
    return `
      <div class="state-box">
        <div class="state-icon danger">${ICONS.alert}</div>
        <div class="state-title">Telemetry Request Failed</div>
        <div class="state-desc">${escapeHtml(message)}</div>
        ${retryBtn}
      </div>
    `;
  }

  /* ==============================================================
     CUSTOM INTERACTIVE SVG CHARTS
     ============================================================== */
  const Charts = {
    sparkline(values, color = "#00D4FF") {
      if (!values || values.length < 2) return "";
      const w = 88;
      const h = 30;
      const pad = 2;
      const min = Math.min(...values);
      const max = Math.max(...values);
      const span = max - min || 1;
      const pts = values.map((v, i) => {
        const x = pad + (i / (values.length - 1)) * (w - pad * 2);
        const y = h - pad - ((v - min) / span) * (h - pad * 2);
        return [x, y];
      });
      const lineD = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      const areaD = `${lineD} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
      const gradId = `sp-${Math.random().toString(36).slice(2, 8)}`;
      return `
        <svg viewBox="0 0 ${w} ${h}" class="sparkline-box" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="${areaD}" fill="url(#${gradId})"/>
          <path d="${lineD}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    },

    horizontalBars(container, entries, options = {}) {
      if (!container) return;
      if (!entries || !entries.length) {
        container.innerHTML = stateEmpty("No Distribution Data", "Adjust filters to inspect distributions.");
        return;
      }
      const {
        valueFormatter = (v) => formatNumber(v),
        tone = "cyan",
        showShare = true,
      } = options;
      const max = Math.max(...entries.map(([, v]) => v)) || 1;
      const total = entries.reduce((acc, [, v]) => acc + v, 0) || 1;

      container.innerHTML = `
        <div class="hbar-list">
          ${entries
            .map(([label, val]) => {
              const pct = Math.max(2, (val / max) * 100);
              const share = ((val / total) * 100).toFixed(1);
              return `
                <div class="hbar-item">
                  <div class="hbar-meta">
                    <span class="hbar-name">${escapeHtml(label)}</span>
                    <span class="hbar-val">${escapeHtml(valueFormatter(val))}${showShare ? ` (${share}%)` : ""}</span>
                  </div>
                  <div class="hbar-track">
                    <div class="hbar-fill ${tone === "green" ? "green" : tone === "danger" ? "danger" : ""}" data-target-width="${pct.toFixed(1)}%"></div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;

      requestAnimationFrame(() => {
        container.querySelectorAll(".hbar-fill").forEach((el) => {
          el.style.width = el.dataset.targetWidth;
        });
      });
    },

    donut(container, entries, options = {}) {
      if (!container) return;
      if (!entries || !entries.length) {
        container.innerHTML = stateEmpty("No Breakdown Data", "No category counts available.");
        return;
      }
      const colors = options.colors || ["#00D4FF", "#B7F34A", "#FFB84D", "#FF5364", "#6C8CFF", "#4CE0B3"];
      const total = entries.reduce((acc, [, v]) => acc + v, 0) || 1;
      const size = 176;
      const r = 64;
      const circ = 2 * Math.PI * r;
      let offset = 0;

      const segments = entries.map(([label, val], idx) => {
        const frac = val / total;
        const dash = frac * circ;
        const seg = {
          label,
          val,
          share: (frac * 100).toFixed(1),
          color: colors[idx % colors.length],
          dash,
          offset,
        };
        offset += dash;
        return seg;
      });

      container.innerHTML = `
        <div class="donut-layout">
          <div style="position:relative;width:${size}px;height:${size}px;">
            <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="transform:rotate(-90deg);">
              <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(137,152,171,0.12)" stroke-width="18"/>
              ${segments
                .map(
                  (s) => `
                  <circle
                    cx="${size / 2}"
                    cy="${size / 2}"
                    r="${r}"
                    fill="none"
                    stroke="${s.color}"
                    stroke-width="18"
                    stroke-dasharray="${s.dash.toFixed(2)} ${(circ - s.dash).toFixed(2)}"
                    stroke-dashoffset="${(-s.offset).toFixed(2)}"
                    style="transition:stroke-width 0.2s ease, opacity 0.2s ease;"
                    data-seg-label="${escapeHtml(s.label)}"
                  />`
                )
                .join("")}
            </svg>
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;">
              <span class="mono" style="font-size:22px;font-weight:700;color:var(--text-primary);">${formatNumber(total)}</span>
              <span class="mono" style="font-size:10px;color:var(--text-secondary);letter-spacing:0.08em;text-transform:uppercase;">${escapeHtml(options.centerLabel || "Incidents")}</span>
            </div>
          </div>
          <div class="donut-legend">
            ${segments
              .map(
                (s) => `
                <div class="donut-legend-row">
                  <div class="donut-legend-left">
                    <span class="donut-swatch" style="background:${s.color};"></span>
                    <span>${escapeHtml(s.label)}</span>
                  </div>
                  <span class="mono" style="font-size:12px;color:var(--text-secondary);">${formatNumber(s.val)} &middot; ${s.share}%</span>
                </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    },

    areaLine(container, labels, seriesList, options = {}) {
      if (!container) return;
      if (!labels.length || !seriesList.length) {
        container.innerHTML = stateEmpty("No Timeline Data", "No yearly data matches the selected filters.");
        return;
      }

      const {
        height = 290,
        valueFormatter = (v) => formatNumber(v),
        showArea = true,
      } = options;

      const width = 760;
      const pad = { top: 20, right: 20, bottom: 34, left: 54 };
      const innerW = width - pad.left - pad.right;
      const innerH = height - pad.top - pad.bottom;

      const allVals = seriesList.flatMap((s) => s.values);
      const maxVal = Math.max(...allVals, 1);
      const yTicks = 4;

      const xFor = (i) =>
        labels.length === 1
          ? pad.left + innerW / 2
          : pad.left + (i / (labels.length - 1)) * innerW;
      const yFor = (v) => pad.top + innerH - (v / maxVal) * innerH;

      const gridLines = Array.from({ length: yTicks + 1 }, (_, idx) => {
        const val = (maxVal / yTicks) * idx;
        const y = yFor(val);
        return `
          <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="rgba(137,152,171,0.12)" stroke-dasharray="3 4"/>
          <text x="${pad.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#8998AB" font-family="JetBrains Mono, monospace" font-size="10.5">${escapeHtml(formatCompact(Math.round(val)))}</text>
        `;
      }).join("");

      const labelStep = labels.length > 10 ? 2 : 1;
      const xLabels = labels
        .map((lbl, i) => {
          if (i % labelStep !== 0 && i !== labels.length - 1) return "";
          const x = xFor(i);
          return `<text x="${x.toFixed(1)}" y="${height - 10}" text-anchor="middle" fill="#8998AB" font-family="JetBrains Mono, monospace" font-size="10.5">${escapeHtml(lbl)}</text>`;
        })
        .join("");

      const seriesMarkup = seriesList
        .map((s, sIdx) => {
          const pts = s.values.map((v, i) => [xFor(i), yFor(v)]);
          const lineD = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
          const areaD = `${lineD} L${pts[pts.length - 1][0].toFixed(1)},${(pad.top + innerH).toFixed(1)} L${pts[0][0].toFixed(1)},${(pad.top + innerH).toFixed(1)} Z`;
          const gradId = `area-${sIdx}-${Math.random().toString(36).slice(2, 7)}`;

          return `
            ${
              showArea
                ? `<defs>
                    <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="${s.color}" stop-opacity="0.28"/>
                      <stop offset="100%" stop-color="${s.color}" stop-opacity="0.01"/>
                    </linearGradient>
                  </defs>
                  <path d="${areaD}" fill="url(#${gradId})"/>`
                : ""
            }
            <path d="${lineD}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="chart-line-path"/>
            ${pts
              .map(
                ([x, y], i) => `
                <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${s.color}" stroke="#080D16" stroke-width="1.5" data-point-idx="${i}"/>`
              )
              .join("")}
          `;
        })
        .join("");

      // Hover hit columns
      const colW = labels.length > 1 ? innerW / (labels.length - 1) : innerW;
      const hitRects = labels
        .map((_, i) => {
          const x = xFor(i) - colW / 2;
          return `<rect x="${Math.max(pad.left, x).toFixed(1)}" y="${pad.top}" width="${colW.toFixed(1)}" height="${innerH}" fill="transparent" data-hover-idx="${i}" style="cursor:crosshair;"/>`;
        })
        .join("");

      container.innerHTML = `
        <div class="chart-stage">
          <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;overflow:visible;">
            ${gridLines}
            ${xLabels}
            <line id="chart-crosshair" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + innerH}" stroke="rgba(0,212,255,0.4)" stroke-dasharray="3 3" style="opacity:0;transition:opacity 0.12s;"/>
            ${seriesMarkup}
            ${hitRects}
          </svg>
          <div class="chart-tooltip" id="chart-tooltip"></div>
        </div>
      `;

      const stage = container.querySelector(".chart-stage");
      const tooltip = container.querySelector("#chart-tooltip");
      const crosshair = container.querySelector("#chart-crosshair");

      stage.querySelectorAll("[data-hover-idx]").forEach((rect) => {
        rect.addEventListener("mouseenter", () => {
          const idx = Number(rect.dataset.hoverIdx);
          const x = xFor(idx);
          crosshair.setAttribute("x1", x.toFixed(1));
          crosshair.setAttribute("x2", x.toFixed(1));
          crosshair.style.opacity = "1";

          const rows = seriesList
            .map(
              (s) => `
              <div class="chart-tooltip-row">
                <span style="color:${s.color};">${escapeHtml(s.name)}</span>
                <strong>${escapeHtml(valueFormatter(s.values[idx]))}</strong>
              </div>`
            )
            .join("");

          tooltip.innerHTML = `
            <div class="chart-tooltip-title">YEAR ${escapeHtml(labels[idx])}</div>
            ${rows}
          `;
          const leftPct = Math.min(84, Math.max(16, (x / width) * 100));
          tooltip.style.left = `${leftPct}%`;
          tooltip.style.top = `${(Math.min(...seriesList.map((s) => yFor(s.values[idx]))) / height) * 100}%`;
          tooltip.classList.add("visible");
        });
      });

      stage.addEventListener("mouseleave", () => {
        crosshair.style.opacity = "0";
        tooltip.classList.remove("visible");
      });
    },
  };

  return {
    API,
    ICONS,
    Charts,
    escapeHtml,
    formatNumber,
    formatCompact,
    severityBadge,
    apiFetch,
    renderNav,
    renderFooter,
    stateLoading,
    stateEmpty,
    stateError,
  };
})();
