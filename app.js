/* ==========================================================================
   KOREAN WAR TIMELINE EXPERIENCE — INTERACTIVE APPLICATION ENGINE (V2)
   Supports 27 unique events, photo galleries, real credits, Newsreel Film
   multi-beat player, Who Was Involved forces card, and full offline export.
   ========================================================================== */
(function () {
  "use strict";

  const GEO = window.KW_GEO;
  const IMGS = window.KW_IMAGES;
  const CREDITS = window.KW_CREDITS || {};
  const DATA = window.KW_DATA;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const VW = GEO.main.viewBox[0];
  const VH = GEO.main.viewBox[1];
  const I_VW = GEO.inset.viewBox[0];
  const I_VH = GEO.inset.viewBox[1];
  const COL_W = 88;

  const state = {
    view: "map",
    phaseId: "sep1950",
    showArrows: true,
    activeEventId: null,
    flagPage: 0,
    photoIdx: 0,
    mediaMode: "photo", // "photo" | "film"
    reelPlaying: false,
    reelTimer: null,
    reelElapsed: 0,
    reelDuration: 15,
    introShown: {}
  };

  function project(lon, lat, bounds) {
    return [(lon - bounds.L0) * bounds.cosLat * bounds.scale, (bounds.B1 - lat) * bounds.scale];
  }
  const pMain = (lon, lat) => project(lon, lat, GEO.main.bounds);
  const pInset = (lon, lat) => project(lon, lat, GEO.inset.bounds);

  function el(tag, attrs, parent) {
    const n = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  function polyToD(ring, projFn) {
    return "M" + ring.map(([lo, la]) => { const [x, y] = projFn(lo, la); return `${x.toFixed(1)},${y.toFixed(1)}`; }).join("L") + "Z";
  }

  function lineToD(pts, projFn) {
    return "M" + pts.map(([lo, la]) => { const [x, y] = projFn(lo, la); return `${x.toFixed(1)},${y.toFixed(1)}`; }).join("L");
  }

  function arrowCurveD(pts, projFn) {
    const xy = pts.map(([lo, la]) => projFn(lo, la));
    if (xy.length === 2) {
      const [x1, y1] = xy[0], [x2, y2] = xy[1];
      const mx = (x1 + x2) / 2 - (y2 - y1) * 0.14;
      const my = (y1 + y2) / 2 + (x2 - x1) * 0.14;
      return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    }
    let d = `M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)}`;
    for (let i = 1; i < xy.length - 1; i++) {
      const cx = (xy[i][0] + xy[i + 1][0]) / 2;
      const cy = (xy[i][1] + xy[i + 1][1]) / 2;
      d += ` Q${xy[i][0].toFixed(1)},${xy[i][1].toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}`;
    }
    const last = xy[xy.length - 1];
    return d + ` T${last[0].toFixed(1)},${last[1].toFixed(1)}`;
  }

  function plainText(html) {
    const tmp = document.createElement("span");
    tmp.innerHTML = html || "";
    return tmp.textContent || "";
  }

  const MEDAL_SVG = `<svg class="tile-medal" viewBox="0 0 26 30" aria-hidden="true">
    <rect x="7" y="0" width="12" height="12" fill="#5da0c9" stroke="#e7d8a8" stroke-width="0.6"/>
    <rect x="10.2" y="0" width="1.6" height="12" fill="#fff"/>
    <rect x="14.2" y="0" width="1.6" height="12" fill="#fff"/>
    <circle cx="13" cy="19" r="9.2" fill="url(#medal-gold)" stroke="#f6e7bb" stroke-width="1.1"/>
    <circle cx="13" cy="19" r="6.8" fill="none" stroke="#785819" stroke-width="0.7" opacity="0.7"/>
    <polygon points="13,14 14.4,17.4 18,17.7 15.2,20 16,23.5 13,21.6 10,23.5 10.8,20 8,17.7 11.6,17.4" fill="#fff6d4"/>
  </svg>`;

  /* ==========================================================================
     1. BUILD BASE THEATER SVG MAP
     ========================================================================== */
  let mapGroups = {};

  function initTheaterMap() {
    const svg = document.getElementById("theater-map");
    svg.innerHTML = "";
    const defs = el("defs", {}, svg);

    const og = el("radialGradient", { id: "ocean-grad", cx: "53%", cy: "48%", r: "65%" }, defs);
    el("stop", { offset: "0%", "stop-color": "#2f4652" }, og);
    el("stop", { offset: "62%", "stop-color": "#1e2e37" }, og);
    el("stop", { offset: "100%", "stop-color": "#131e24" }, og);

    const mg = el("radialGradient", { id: "medal-gold", cx: "36%", cy: "30%", r: "70%" }, defs);
    el("stop", { offset: "0%", "stop-color": "#ffebb0" }, mg);
    el("stop", { offset: "58%", "stop-color": "#cfa042" }, mg);
    el("stop", { offset: "100%", "stop-color": "#7b5816" }, mg);

    function makeMarker(id, color) {
      const m = el("marker", { id, viewBox: "0 0 10 10", refX: "7.5", refY: "5", markerWidth: "5.2", markerHeight: "5.2", orient: "auto-start-reverse" }, defs);
      el("path", { d: "M0,1 L9,5 L0,9 L2.2,5 Z", fill: color }, m);
    }
    makeMarker("arrow-un", "#8ecae6");
    makeMarker("arrow-comm", "#f06e6e");

    const clip = el("clipPath", { id: "korea-clip" }, defs);
    el("path", { d: GEO.main.paths.north_korea }, clip);
    el("path", { d: GEO.main.paths.south_korea }, clip);

    el("rect", { x: 0, y: 0, width: VW, height: VH, fill: "url(#ocean-grad)" }, svg);

    const grat = el("g", { opacity: "0.22" }, svg);
    for (let lon = 120; lon <= 136; lon += 2) {
      const [x1, y1] = pMain(lon, 45);
      const [x2, y2] = pMain(lon, 31);
      el("line", { x1, y1, x2, y2, stroke: "#b7ced6", "stroke-width": "0.6" }, grat);
    }
    for (let lat = 33; lat <= 43; lat += 2) {
      const [x1, y1] = pMain(116, lat);
      const [x2, y2] = pMain(139, lat);
      el("line", { x1, y1, x2, y2, stroke: "#b7ced6", "stroke-width": "0.6" }, grat);
    }

    const land = el("g", { class: "surrounding-land" }, svg);
    const landAttrs = { fill: "#464b35", stroke: "rgba(231,216,168,0.28)", "stroke-width": "0.9" };
    el("path", { d: GEO.main.paths.china, ...landAttrs }, land);
    el("path", { d: GEO.main.paths.russia, ...landAttrs, fill: "#3e4231" }, land);
    el("path", { d: GEO.main.paths.japan, ...landAttrs, fill: "#4b4f3a" }, land);

    el("path", { d: GEO.main.paths.north_korea, fill: "#0e161a", transform: "translate(2,3)", opacity: "0.55" }, svg);
    el("path", { d: GEO.main.paths.south_korea, fill: "#0e161a", transform: "translate(2,3)", opacity: "0.55" }, svg);
    el("path", { d: GEO.main.paths.north_korea, fill: "#5a5d42" }, svg);
    el("path", { d: GEO.main.paths.south_korea, fill: "#5a5d42" }, svg);

    mapGroups.territory = el("g", { "clip-path": "url(#korea-clip)", class: "territory-layer" }, svg);

    const rivers = el("g", { class: "rivers-layer" }, svg);
    DATA.rivers.forEach((r) => el("path", { d: lineToD(r.pts, pMain), class: "river-line" }, rivers));
    const [cx, cy] = pMain(127.20, 40.50);
    el("ellipse", { cx, cy, rx: 3.5, ry: 7.5, transform: `rotate(18 ${cx} ${cy})`, fill: "rgba(130,185,205,0.5)", stroke: "rgba(220,235,240,0.4)", "stroke-width": "0.6" }, rivers);

    const coast = el("g", { fill: "none", stroke: "rgba(231,216,168,0.52)", "stroke-width": "0.95" }, svg);
    el("path", { d: GEO.main.paths.north_korea }, coast);
    el("path", { d: GEO.main.paths.south_korea }, coast);

    // 38th Parallel reference line (nudged cleanly left of sea label)
    const [px1, py38] = pMain(124.2, 38.0);
    const [px2] = pMain(129.8, 38.0);
    el("line", { x1: px1, y1: py38, x2: px2, y2: py38, class: "parallel-line", opacity: "0.72" }, svg);
    const p38t = el("text", { x: px2 + 5, y: py38 - 4, class: "map-city-label", fill: "#e7d8a8" }, svg);
    p38t.textContent = "38°N";

    mapGroups.frontline = el("g", {}, svg);
    mapGroups.arrows = el("g", { class: "campaign-arrow-group" }, svg);

    const labels = el("g", {}, svg);
    const oLabels = [
      { t: "YELLOW SEA", lon: 123.3, lat: 36.2, rot: -18 },
      { t: "EAST SEA", lon: 132.2, lat: 38.9, rot: 0 },
      { t: "(SEA OF JAPAN)", lon: 132.2, lat: 38.3, rot: 0, sm: true },
      { t: "KOREA STRAIT", lon: 129.6, lat: 34.3, rot: -28 },
      { t: "MANCHURIA", lon: 123.6, lat: 42.1, c: true },
      { t: "CHINA", lon: 120.4, lat: 40.3, c: true },
      { t: "USSR", lon: 131.8, lat: 43.2, c: true },
      { t: "JAPAN", lon: 132.4, lat: 34.7, c: true }
    ];
    oLabels.forEach((lbl) => {
      const [x, y] = pMain(lbl.lon, lbl.lat);
      const t = el("text", { x, y, class: lbl.c ? "map-country-label" : "map-ocean-label", transform: lbl.rot ? `rotate(${lbl.rot} ${x} ${y})` : "" }, labels);
      if (lbl.sm) t.setAttribute("font-size", "9");
      t.textContent = lbl.t;
    });

    const citiesG = el("g", {}, svg);
    DATA.cities.forEach((c) => {
      const [x, y] = pMain(c.lon, c.lat);
      el("circle", { cx: x, cy: y, r: c.major ? 2.6 : 1.7, class: "map-city-dot" }, citiesG);
      const tx = el("text", { x: x + c.dx, y: y + c.dy, class: "map-city-label" }, citiesG);
      if (c.major) tx.setAttribute("font-weight", "800");
      tx.textContent = c.name;
    });

    // Subtle grain + soft horizontal edge fades
    el("rect", { x: 0, y: 0, width: VW, height: VH, filter: "url(#paper-grain)", opacity: "0.38", "pointer-events": "none" }, svg);
    const fl = el("linearGradient", { id: "edge-fade-l", x1: "0%", y1: "0%", x2: "100%", y2: "0%" }, defs);
    el("stop", { offset: "0%", "stop-color": "#131e24", "stop-opacity": "0.96" }, fl);
    el("stop", { offset: "100%", "stop-color": "#131e24", "stop-opacity": "0" }, fl);
    const fr = el("linearGradient", { id: "edge-fade-r", x1: "100%", y1: "0%", x2: "0%", y2: "0%" }, defs);
    el("stop", { offset: "0%", "stop-color": "#131e24", "stop-opacity": "0.96" }, fr);
    el("stop", { offset: "100%", "stop-color": "#131e24", "stop-opacity": "0" }, fr);
    el("rect", { x: 0, y: 0, width: 120, height: VH, fill: "url(#edge-fade-l)", "pointer-events": "none" }, svg);
    el("rect", { x: VW - 120, y: 0, width: 120, height: VH, fill: "url(#edge-fade-r)", "pointer-events": "none" }, svg);
  }

  function getSvgViewportTransform() {
    const view = document.getElementById("map-view");
    const w = view.clientWidth;
    const h = view.clientHeight;
    const scale = Math.min(w / VW, h / VH);
    const ox = (w - VW * scale) / 2;
    const oy = (h - VH * scale) / 2;
    return { scale, ox, oy, w, h };
  }

  function svgToOverlayPx(sx, sy, tf) {
    return [tf.ox + sx * tf.scale, tf.oy + sy * tf.scale];
  }

  function getPhase(id) {
    return DATA.phases.find((p) => p.id === id) || DATA.phases[2];
  }

  function renderMapPhase() {
    const phase = getPhase(state.phaseId);
    const stage = document.getElementById("stage");
    stage.dataset.phase = phase.id;
    stage.classList.toggle("hide-arrows", !state.showArrows);

    const tg = mapGroups.territory;
    tg.innerHTML = "";
    const baseAlpha = phase.baseOpacity !== undefined ? phase.baseOpacity : 0.92;
    phase.commPolys.forEach((ring) => el("path", { d: polyToD(ring, pMain), fill: "#8f1c20", opacity: baseAlpha }, tg));
    phase.unPolys.forEach((ring) => el("path", { d: polyToD(ring, pMain), fill: "#2f4c5c", opacity: baseAlpha }, tg));

    const fg = mapGroups.frontline;
    fg.innerHTML = "";
    if (phase.frontline && phase.frontline.length) {
      el("path", {
        d: lineToD(phase.frontline, pMain),
        class: phase.isDmz ? "dmz-line" : "frontline-stroke",
        "clip-path": "url(#korea-clip)"
      }, fg);
    }

    const ag = mapGroups.arrows;
    ag.innerHTML = "";
    (phase.arrows || []).forEach((ar) => {
      const color = ar.side === "un" ? "#8ecae6" : "#f06e6e";
      const marker = ar.side === "un" ? "url(#arrow-un)" : "url(#arrow-comm)";
      el("path", {
        d: arrowCurveD(ar.pts, pMain),
        stroke: color,
        class: "campaign-arrow arrow-animated",
        "stroke-dasharray": ar.dashed ? "5 5" : "9 5",
        "marker-end": marker
      }, ag);
    });

    const phaseEventsCount = DATA.events.filter((e) => e.phases.includes(phase.id)).length;
    document.getElementById("legend-eyebrow").textContent = phase.eyebrow;
    const ly = document.getElementById("legend-year");
    ly.textContent = phase.legendYear;
    ly.classList.toggle("is-text", Boolean(phase.isTextYear));
    document.getElementById("legend-year-sub").innerHTML = phase.legendSub;
    document.getElementById("swatch-un").classList.toggle("legend-dimmed", Boolean(phase.dimLegend));
    document.getElementById("swatch-comm").classList.toggle("legend-dimmed", Boolean(phase.dimLegend));

    document.getElementById("phase-banner-eyebrow").textContent = `${phase.eyebrow} · ${phaseEventsCount} EVENTS`;
    document.getElementById("phase-banner-title").innerHTML = phase.bannerTitle;
    document.getElementById("phase-banner-sub").textContent = `${DATA.events.length} unique events across 1945–Present · Click any card for photos & film`;

    renderOverlayCards();

    const chartBg = document.getElementById("chart-bg");
    if (IMGS[phase.chartBg]) chartBg.style.backgroundImage = `url(${IMGS[phase.chartBg]})`;
  }

  function renderOverlayCards() {
    const phase = getPhase(state.phaseId);
    const linesLayer = document.getElementById("map-lines-layer");
    const markersLayer = document.getElementById("map-markers-layer");
    const cardsLayer = document.getElementById("map-cards-layer");
    linesLayer.innerHTML = "";
    markersLayer.innerHTML = "";
    cardsLayer.innerHTML = "";

    const tf = getSvgViewportTransform();
    const events = DATA.events.filter((e) => e.phases.includes(phase.id));
    const isNarrow = tf.w < 780;

    events.forEach((ev, idx) => {
      const [msx, msy] = pMain(ev.lon, ev.lat);
      const [mx, my] = svgToOverlayPx(msx, msy, tf);

      let [csx, csy] = ev.cardPos;
      if (isNarrow) {
        csx = csx < 640 ? 225 : 1045;
        csy = Math.max(105, Math.min(475, csy));
      }
      let [cx, cy] = svgToOverlayPx(csx, csy, tf);
      cx = Math.max(58, Math.min(tf.w - 58, cx));
      cy = Math.max(66, Math.min(tf.h - 68, cy));

      const dx = cx - mx, dy = cy - my;
      const line = document.createElement("div");
      line.className = "leader-line";
      line.style.left = `${mx}px`;
      line.style.top = `${my}px`;
      line.style.width = `${Math.hypot(dx, dy)}px`;
      line.style.transform = `rotate(${(Math.atan2(dy, dx) * 180) / Math.PI}deg)`;
      linesLayer.appendChild(line);

      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = `pin-marker${ev.major ? " is-major" : ""}`;
      pin.style.left = `${mx}px`;
      pin.style.top = `${my}px`;
      pin.setAttribute("aria-label", `${plainText(ev.shortTitle)} (${ev.dateLabel})`);
      markersLayer.appendChild(pin);

      const primaryImg = (ev.gallery && ev.gallery[0]) || ev.id;
      const card = document.createElement("button");
      card.type = "button";
      card.id = `card-${ev.id}`;
      card.className = "event-tile";
      card.style.left = `${cx}px`;
      card.style.top = `${cy}px`;
      card.innerHTML = `
        ${ev.major ? MEDAL_SVG : ""}
        <div class="tile-img-wrap">
          <img src="${IMGS[primaryImg]}" alt="${plainText(ev.shortTitle)}" />
          <div class="tile-side-bar side-${ev.side}"></div>
        </div>
        <div class="tile-caption">
          ${ev.shortTitle}
          <span class="tile-date">${ev.dateLabel}</span>
        </div>
      `;
      cardsLayer.appendChild(card);

      const setHover = (on) => {
        pin.classList.toggle("is-hovered", on);
        line.classList.toggle("is-hovered", on);
      };
      pin.addEventListener("mouseenter", () => setHover(true));
      pin.addEventListener("mouseleave", () => setHover(false));
      card.addEventListener("mouseenter", () => setHover(true));
      card.addEventListener("mouseleave", () => setHover(false));

      const openFn = () => openDossier(ev.id);
      pin.addEventListener("click", openFn);
      card.addEventListener("click", openFn);

      setTimeout(() => {
        pin.classList.add("is-visible");
        line.classList.add("is-visible");
        card.classList.add("is-visible");
      }, 35 + idx * 48);
    });
  }

  /* ==========================================================================
     2. BUILD HORIZONTALLY SCROLLABLE GANTT CHART VIEW
     ========================================================================== */
  function initChartView() {
    const canvas = document.getElementById("chart-canvas");
    canvas.innerHTML = "";
    const cols = DATA.buildChartColumns();
    canvas.style.width = `${cols.length * COL_W}px`;

    const head = document.createElement("div");
    head.className = "chart-header-row";
    cols.forEach((c) => {
      const cell = document.createElement("div");
      cell.className = `chart-col-head${c.yearStart ? " is-year-start" : ""}`;
      cell.textContent = c.label;
      head.appendChild(cell);
    });
    canvas.appendChild(head);

    const area = document.createElement("div");
    area.className = "chart-grid-area";

    const gridBg = document.createElement("div");
    gridBg.className = "chart-grid-bg";
    cols.forEach((c) => {
      const gc = document.createElement("div");
      gc.className = `chart-grid-col${c.yearStart ? " is-year-start" : ""}`;
      if (c.yearStart) {
        const wm = document.createElement("div");
        wm.className = "chart-year-watermark";
        wm.textContent = c.yearStart;
        gc.appendChild(wm);
      }
      gridBg.appendChild(gc);
    });
    area.appendChild(gridBg);

    const sorted = [...DATA.events].sort((a, b) => a.chartStart - b.chartStart);
    const lanes = [];
    sorted.forEach((ev) => {
      let laneIdx = lanes.findIndex((endCol) => ev.chartStart >= endCol + 0.35);
      if (laneIdx === -1) {
        laneIdx = lanes.length;
        lanes.push(0);
      }
      const effectiveSpan = Math.max(ev.chartSpan, ev.chartSpan < 2.4 ? 3.25 : ev.chartSpan);
      lanes[laneIdx] = ev.chartStart + effectiveSpan;

      const row = document.createElement("div");
      row.className = "chart-bar-row";
      row.style.position = "absolute";
      row.style.left = "0";
      row.style.right = "0";
      row.style.top = `${16 + laneIdx * 38}px`;

      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = `chart-bar side-${ev.side}`;
      bar.style.left = `${ev.chartStart * COL_W}px`;
      const pxW = Math.max(32, ev.chartSpan * COL_W - 6);
      bar.style.width = `${pxW}px`;
      const isNarrow = pxW < 155;
      bar.innerHTML = isNarrow
        ? `<span class="bar-plus">+</span><span class="chart-bar-label-outside">${ev.shortTitle} (${ev.dateLabel})</span>`
        : `<span class="bar-plus">+</span><span>${ev.shortTitle}</span>`;
      bar.addEventListener("click", () => openDossier(ev.id));
      row.appendChild(bar);
      area.appendChild(row);
    });

    area.style.height = `${Math.max(440, lanes.length * 38 + 70)}px`;
    canvas.appendChild(area);
  }

  function scrollChartToPhase(phase) {
    const scroller = document.getElementById("chart-scroll");
    scroller.scrollTo({ left: Math.max(0, (phase.chartScrollCol || 0) * COL_W - 40), behavior: "smooth" });
  }

  /* ==========================================================================
     3. PHASE BUTTONS & VIEW SWITCHING
     ========================================================================== */
  function initPhaseButtons() {
    const wrap = document.getElementById("phase-buttons");
    wrap.innerHTML = "";
    DATA.phases.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-btn";
      btn.dataset.phase = p.id;
      btn.setAttribute("role", "tab");
      btn.innerHTML = p.buttonHtml;
      btn.addEventListener("click", () => selectPhase(p.id, true));
      wrap.appendChild(btn);
    });
    syncPhaseButtons();
  }

  function syncPhaseButtons() {
    const idx = DATA.phases.findIndex((p) => p.id === state.phaseId);
    document.querySelectorAll(".phase-btn").forEach((b) => {
      const active = b.dataset.phase === state.phaseId;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.getElementById("btn-prev-phase").disabled = idx <= 0;
    document.getElementById("btn-next-phase").disabled = idx >= DATA.phases.length - 1;
  }

  function selectPhase(phaseId, userTriggered) {
    state.phaseId = phaseId;
    syncPhaseButtons();
    renderMapPhase();
    const phase = getPhase(phaseId);
    if (state.view === "chart") scrollChartToPhase(phase);
    if (userTriggered && phase.hasIntroModal && !state.introShown[phaseId]) {
      state.introShown[phaseId] = true;
      openEraModal(phase);
    }
  }

  function setView(view) {
    state.view = view;
    const stage = document.getElementById("stage");
    stage.classList.toggle("view-map", view === "map");
    stage.classList.toggle("view-chart", view === "chart");
    document.getElementById("view-switch").classList.toggle("is-chart", view === "chart");
    document.getElementById("btn-view-map").classList.toggle("is-active", view === "map");
    document.getElementById("btn-view-chart").classList.toggle("is-active", view === "chart");
    if (view === "chart") scrollChartToPhase(getPhase(state.phaseId));
    else requestAnimationFrame(() => renderOverlayCards());
  }

  /* ==========================================================================
     4. UPGRADED 3-PART DOSSIER MODAL (Gallery + Film Player + Forces + Map)
     ========================================================================== */
  function getActiveEvent() {
    return DATA.events.find((e) => e.id === state.activeEventId);
  }

  function openDossier(eventId) {
    const idx = DATA.events.findIndex((e) => e.id === eventId);
    if (idx === -1) return;
    const ev = DATA.events[idx];
    stopReel();
    state.activeEventId = ev.id;
    state.flagPage = 0;
    state.photoIdx = 0;
    state.reelElapsed = 0;
    setMediaMode("photo");

    document.getElementById("dossier-counter").textContent = `EVENT ${idx + 1} OF ${DATA.events.length}`;
    document.getElementById("dossier-panels").classList.toggle("layout-photo-left", ev.layout === "photo-left");

    const streamersWrap = document.getElementById("dossier-streamers");
    streamersWrap.innerHTML = "";
    if (ev.streamer) {
      const r = document.createElement("div");
      r.className = "streamer-ribbon";
      r.innerHTML = `<span class="streamer-grommet"></span><span class="streamer-text">${ev.streamer}</span><span>&#9733;</span>`;
      streamersWrap.appendChild(r);
    }

    document.getElementById("dossier-ref").textContent = ev.ref;
    document.getElementById("dossier-title").innerHTML = ev.title;
    document.getElementById("dossier-date-start").textContent = ev.startDate;
    document.getElementById("dossier-date-end").textContent = ev.endDate;
    document.getElementById("dossier-location").innerHTML = ev.location;
    document.getElementById("dossier-command").innerHTML = ev.command;
    document.getElementById("dossier-outcome").innerHTML = ev.outcome;
    document.getElementById("dossier-logged").textContent = ev.loggedBy;
    document.getElementById("dossier-approved").textContent = ev.approvedBy;
    document.getElementById("dossier-forces-un").innerHTML = ev.forcesUn || "";
    document.getElementById("dossier-forces-comm").innerHTML = ev.forcesComm || "";

    const prose = document.getElementById("dossier-prose");
    prose.innerHTML = ev.prose.map((p) => `<p>${p}</p>`).join("");
    prose.scrollTop = 0;

    renderDossierPhoto(ev);
    renderDossierFlags(ev);

    // Verified external public-domain film link
    const filmObj = DATA.films[ev.film] || DATA.films.thisIsKorea;
    const filmLink = document.getElementById("dossier-film-link");
    filmLink.href = filmObj.url;
    document.getElementById("dossier-film-label").innerHTML = `Watch: ${filmObj.title}`;

    // Reel defaults
    document.getElementById("reel-progress").style.width = "0%";
    document.getElementById("reel-time").textContent = `0:00 / 0:${state.reelDuration}`;
    updateReelCaption(ev, 0);

    // Field Notebook
    const ph = getPhase(ev.phases[0]);
    document.getElementById("nb-phase-name").innerHTML = ph.bannerTitle;
    document.getElementById("nb-facts").innerHTML = ev.nbFacts.map((f) => `<dt>${f.k}</dt><dd>${f.v}</dd>`).join("");
    document.getElementById("nb-quote").innerHTML = ev.nbQuote;
    const ns = ev.lat >= 0 ? "N" : "S", ew = ev.lon >= 0 ? "E" : "W";
    document.getElementById("nb-coords").textContent = `${Math.abs(ev.lat).toFixed(2)}°${ns} ${Math.abs(ev.lon).toFixed(2)}°${ew}`;
    renderInsetMap(ev, ph);

    showModal("dossier-modal");
  }

  function renderDossierPhoto(ev) {
    const gallery = ev.gallery && ev.gallery.length ? ev.gallery : [ev.id];
    const safeIdx = ((state.photoIdx % gallery.length) + gallery.length) % gallery.length;
    state.photoIdx = safeIdx;
    const imgKey = gallery[safeIdx];
    const img = document.getElementById("dossier-photo");
    img.src = IMGS[imgKey] || IMGS[ev.id];
    img.alt = plainText(ev.shortTitle);

    const nav = document.getElementById("photo-gallery-nav");
    nav.style.display = gallery.length > 1 ? "flex" : "none";
    document.getElementById("photo-index-label").textContent = `${safeIdx + 1} / ${gallery.length}`;

    document.getElementById("dossier-photo-caption").innerHTML = ev.photoCaption;
    const cred = imgKey.startsWith("gen_")
      ? "Archival Exhibition Illustration · Korean War Timeline"
      : `Source: ${CREDITS[imgKey] || "U.S. National Archives / Public Domain"}`;
    document.getElementById("dossier-photo-credit").textContent = cred;
  }

  function setMediaMode(mode) {
    state.mediaMode = mode;
    const vp = document.getElementById("photo-viewport");
    vp.classList.toggle("is-film-mode", mode === "film");
    document.getElementById("tab-media-photo").classList.toggle("is-active", mode === "photo");
    document.getElementById("tab-media-photo").setAttribute("aria-selected", mode === "photo" ? "true" : "false");
    document.getElementById("tab-media-film").classList.toggle("is-active", mode === "film");
    document.getElementById("tab-media-film").setAttribute("aria-selected", mode === "film" ? "true" : "false");
    if (mode === "film") {
      startReel();
    } else {
      stopReel();
    }
  }

  function updateReelCaption(ev, elapsed) {
    const beats = ev.reelBeats && ev.reelBeats.length ? ev.reelBeats : [ev.photoCaption];
    const bi = Math.min(beats.length - 1, Math.floor((elapsed / state.reelDuration) * beats.length));
    document.getElementById("newsreel-caption").innerHTML = beats[bi];
  }

  function startReel() {
    const ev = getActiveEvent();
    if (!ev) return;
    if (state.reelElapsed >= state.reelDuration) state.reelElapsed = 0;
    state.reelPlaying = true;
    const vp = document.getElementById("photo-viewport");
    vp.classList.add("is-playing");
    document.getElementById("reel-icon-play").style.display = "none";
    document.getElementById("reel-icon-pause").style.display = "block";
    clearInterval(state.reelTimer);
    let lastBeat = -1;
    state.reelTimer = setInterval(() => {
      state.reelElapsed += 0.1;
      if (state.reelElapsed >= state.reelDuration) {
        state.reelElapsed = state.reelDuration;
        stopReel();
      }
      const pct = (state.reelElapsed / state.reelDuration) * 100;
      document.getElementById("reel-progress").style.width = `${pct}%`;
      document.getElementById("reel-time").textContent = `0:${String(Math.floor(state.reelElapsed)).padStart(2, "0")} / 0:${state.reelDuration}`;
      updateReelCaption(ev, state.reelElapsed);

      // Rotate gallery image cleanly halfway through film reel if multiple images exist
      const gallery = ev.gallery || [ev.id];
      const beat = Math.floor((state.reelElapsed / state.reelDuration) * gallery.length);
      if (gallery.length > 1 && beat !== lastBeat && beat < gallery.length) {
        lastBeat = beat;
        state.photoIdx = beat;
        renderDossierPhoto(ev);
      }
    }, 100);
  }

  function stopReel() {
    state.reelPlaying = false;
    clearInterval(state.reelTimer);
    const vp = document.getElementById("photo-viewport");
    if (vp) vp.classList.remove("is-playing");
    const pi = document.getElementById("reel-icon-play");
    const pa = document.getElementById("reel-icon-pause");
    if (pi && pa) {
      pi.style.display = "block";
      pa.style.display = "none";
    }
  }

  function renderDossierFlags(ev) {
    const strip = document.getElementById("dossier-flags");
    const pager = document.getElementById("flags-pager");
    const list = ev.flags || [];
    const perPage = 4;
    const totalPages = Math.ceil(list.length / perPage);
    pager.style.display = totalPages > 1 ? "flex" : "none";
    const slice = list.slice(state.flagPage * perPage, (state.flagPage + 1) * perPage);
    strip.innerHTML = slice.map((code) => {
      const f = DATA.flags[code];
      return f ? `<div class="flag-item">${f.svg.replace("<svg ", '<svg class="flag-svg" ')}<span class="flag-name">${f.name}</span></div>` : "";
    }).join("");
    document.getElementById("btn-flags-prev").disabled = state.flagPage <= 0;
    document.getElementById("btn-flags-next").disabled = state.flagPage >= totalPages - 1;
  }

  function renderInsetMap(ev, phase) {
    const svg = document.getElementById("inset-map");
    svg.innerHTML = "";
    const defs = el("defs", {}, svg);
    const clip = el("clipPath", { id: "inset-korea-clip" }, defs);
    el("path", { d: GEO.inset.paths.north_korea }, clip);
    el("path", { d: GEO.inset.paths.south_korea }, clip);

    el("rect", { x: 0, y: 0, width: I_VW, height: I_VH, fill: "#1d2c34" }, svg);
    el("path", { d: GEO.inset.paths.china, fill: "#3e4231", stroke: "rgba(231,216,168,0.22)", "stroke-width": "0.6" }, svg);
    el("path", { d: GEO.inset.paths.russia, fill: "#393d2d", stroke: "rgba(231,216,168,0.2)", "stroke-width": "0.6" }, svg);
    el("path", { d: GEO.inset.paths.japan, fill: "#434734", stroke: "rgba(231,216,168,0.22)", "stroke-width": "0.6" }, svg);

    const tg = el("g", { "clip-path": "url(#inset-korea-clip)" }, svg);
    el("path", { d: GEO.inset.paths.north_korea, fill: "#5a5d42" }, tg);
    el("path", { d: GEO.inset.paths.south_korea, fill: "#5a5d42" }, tg);
    phase.commPolys.forEach((r) => el("path", { d: polyToD(r, pInset), fill: "#8f1c20", opacity: phase.dimLegend ? 0.5 : 0.88 }, tg));
    phase.unPolys.forEach((r) => el("path", { d: polyToD(r, pInset), fill: "#2f4c5c", opacity: phase.dimLegend ? 0.5 : 0.88 }, tg));

    el("path", { d: GEO.inset.paths.north_korea, fill: "none", stroke: "rgba(231,216,168,0.5)", "stroke-width": "0.8" }, svg);
    el("path", { d: GEO.inset.paths.south_korea, fill: "none", stroke: "rgba(231,216,168,0.5)", "stroke-width": "0.8" }, svg);

    const [ix1, iy38] = pInset(123, 38.0);
    const [ix2] = pInset(132, 38.0);
    el("line", { x1: ix1, y1: iy38, x2: ix2, y2: iy38, stroke: "rgba(231,216,168,0.55)", "stroke-width": "0.9", "stroke-dasharray": "4 3" }, svg);

    if (phase.frontline && phase.frontline.length) {
      el("path", { d: lineToD(phase.frontline, pInset), fill: "none", stroke: "#f2e4bd", "stroke-width": "1.6", "stroke-dasharray": "3 2", "clip-path": "url(#inset-korea-clip)" }, svg);
    }

    const [ex, ey] = pInset(ev.lon, ev.lat);
    el("line", { x1: 0, y1: ey, x2: I_VW, y2: ey, stroke: "rgba(255,236,180,0.28)", "stroke-width": "0.8", "stroke-dasharray": "3 3" }, svg);
    el("line", { x1: ex, y1: 0, x2: ex, y2: I_VH, stroke: "rgba(255,236,180,0.28)", "stroke-width": "0.8", "stroke-dasharray": "3 3" }, svg);
    el("circle", { cx: ex, cy: ey, r: 14, fill: "none", stroke: "#f0ece1", "stroke-width": "1.2", opacity: "0.7" }, svg);
    el("circle", { cx: ex, cy: ey, r: 5.5, fill: "#fff7db", stroke: "#8c2e26", "stroke-width": "1.8", filter: "url(#glow-dot)" }, svg);

    const lbl = el("text", { x: ex > 175 ? ex - 10 : ex + 10, y: ey - 10, "text-anchor": ex > 175 ? "end" : "start", fill: "#fff6dc", "font-size": "10", "font-weight": "700", class: "map-city-label" }, svg);
    lbl.textContent = plainText(ev.shortTitle).toUpperCase();
  }

  /* ==========================================================================
     5. ERA INTRO, STATS, CREDITS & HELP MODALS
     ========================================================================== */
  function openEraModal(phase) {
    const intro = phase.intro || {
      eyebrow: phase.eyebrow,
      title: phase.bannerTitle,
      paragraphs: [
        phase.bannerSub + ".",
        "Click any floating event card on the theater map or switch to the Chart view to explore each battle, its commanders, coalition nations, archival photos, and public-domain newsreel films."
      ],
      stats: [
        { val: phase.shortLabel, lbl: "Selected Phase" },
        { val: String(DATA.events.filter((e) => e.phases.includes(phase.id)).length), lbl: "Unique Dossiers" },
        { val: `${DATA.events.length} Total`, lbl: "Across 1945–Present" }
      ]
    };
    document.getElementById("era-eyebrow").textContent = intro.eyebrow;
    document.getElementById("era-title").innerHTML = intro.title;
    document.getElementById("era-body").innerHTML = intro.paragraphs.map((p) => `<p>${p}</p>`).join("");
    document.getElementById("era-stats").innerHTML = intro.stats
      .map((s) => `<div class="stat-card"><div class="stat-val">${s.val}</div><div class="stat-lbl">${s.lbl}</div></div>`)
      .join("");
    showModal("era-modal");
  }

  function initStatsModal() {
    const renderRows = (arr, cls) => arr.map((r) => `<div class="casualty-row"><div class="casualty-meta"><span>${r.label}</span><strong>${r.val}</strong></div><div class="casualty-bar-track"><div class="casualty-bar-fill ${cls}" style="width:${r.pct}%"></div></div></div>`).join("");
    document.getElementById("stats-body").innerHTML = `
      <p>The Korean War involved 21 United Nations member nations supporting the Republic of Korea against the Democratic People&rsquo;s Republic of Korea, the People&rsquo;s Republic of China, and Soviet air-defense support. Historians still debate exact totals across communist and civilian records.</p>
      <div class="coalition-grid">
        <div class="data-panel"><h3>UN Command &amp; ROK</h3>${renderRows(DATA.casualties.un, "fill-un")}</div>
        <div class="data-panel"><h3>KPA, China &amp; USSR</h3>${renderRows(DATA.casualties.comm, "fill-comm")}</div>
      </div>
      <div class="data-panel" style="margin-top:14px;"><h3>Devastating Civilian Toll</h3>${renderRows(DATA.casualties.civ, "fill-civ")}</div>
      <div class="stats-note">Source synthesis: U.S. Army Center of Military History, American Battle Monuments Commission (Busan Memorial), and Korean War historiography.</div>
    `;
  }

  function showModal(id) { document.getElementById(id).hidden = false; }
  function hideModal(id) { if (id === "dossier-modal") stopReel(); document.getElementById(id).hidden = true; }
  function hideAllModals() {
    stopReel();
    ["dossier-modal", "era-modal", "stats-modal", "credits-modal", "help-overlay"].forEach((id) => {
      document.getElementById(id).hidden = true;
    });
  }

  /* ==========================================================================
     6. EVENTS & BOOTSTRAP
     ========================================================================== */
  function bindEvents() {
    document.getElementById("btn-enter").addEventListener("click", () => {
      document.body.classList.remove("state-splash");
      document.getElementById("app").setAttribute("aria-hidden", "false");
      setTimeout(() => renderOverlayCards(), 200);
    });
    document.getElementById("btn-start-over").addEventListener("click", () => {
      hideAllModals();
      document.body.classList.add("state-splash");
      document.getElementById("app").setAttribute("aria-hidden", "true");
    });

    document.getElementById("btn-credits").addEventListener("click", () => showModal("credits-modal"));
    document.getElementById("btn-stats").addEventListener("click", () => showModal("stats-modal"));
    document.getElementById("btn-help").addEventListener("click", () => showModal("help-overlay"));
    document.getElementById("btn-phase-overview").addEventListener("click", () => openEraModal(getPhase(state.phaseId)));
    document.getElementById("help-overlay").addEventListener("click", () => hideModal("help-overlay"));

    document.getElementById("btn-view-map").addEventListener("click", () => setView("map"));
    document.getElementById("btn-view-chart").addEventListener("click", () => setView("chart"));

    document.getElementById("toggle-arrows").addEventListener("change", (e) => {
      state.showArrows = e.target.checked;
      document.getElementById("stage").classList.toggle("hide-arrows", !state.showArrows);
    });

    document.getElementById("btn-prev-phase").addEventListener("click", () => {
      const idx = DATA.phases.findIndex((p) => p.id === state.phaseId);
      if (idx > 0) selectPhase(DATA.phases[idx - 1].id, true);
    });
    document.getElementById("btn-next-phase").addEventListener("click", () => {
      const idx = DATA.phases.findIndex((p) => p.id === state.phaseId);
      if (idx < DATA.phases.length - 1) selectPhase(DATA.phases[idx + 1].id, true);
    });

    document.querySelectorAll("[data-close]").forEach((node) => {
      node.addEventListener("click", () => hideModal(`${node.dataset.close}-modal`));
    });

    document.getElementById("btn-dossier-prev").addEventListener("click", () => {
      const idx = DATA.events.findIndex((e) => e.id === state.activeEventId);
      openDossier(DATA.events[(idx - 1 + DATA.events.length) % DATA.events.length].id);
    });
    document.getElementById("btn-dossier-next").addEventListener("click", () => {
      const idx = DATA.events.findIndex((e) => e.id === state.activeEventId);
      openDossier(DATA.events[(idx + 1) % DATA.events.length].id);
    });
    document.getElementById("btn-flags-prev").addEventListener("click", () => {
      if (state.flagPage > 0) { state.flagPage--; renderDossierFlags(getActiveEvent()); }
    });
    document.getElementById("btn-flags-next").addEventListener("click", () => {
      state.flagPage++; renderDossierFlags(getActiveEvent());
    });

    // Gallery & Media Tabs
    document.getElementById("tab-media-photo").addEventListener("click", () => setMediaMode("photo"));
    document.getElementById("tab-media-film").addEventListener("click", () => setMediaMode("film"));
    document.getElementById("btn-photo-prev").addEventListener("click", () => {
      const ev = getActiveEvent(); if (!ev) return;
      state.photoIdx--; renderDossierPhoto(ev);
    });
    document.getElementById("btn-photo-next").addEventListener("click", () => {
      const ev = getActiveEvent(); if (!ev) return;
      state.photoIdx++; renderDossierPhoto(ev);
    });
    document.getElementById("btn-reel-play").addEventListener("click", () => {
      if (state.reelPlaying) stopReel();
      else {
        document.getElementById("photo-viewport").classList.add("is-film-mode");
        startReel();
      }
    });
    document.getElementById("reel-bar").addEventListener("click", (e) => {
      const ev = getActiveEvent(); if (!ev) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      state.reelElapsed = frac * state.reelDuration;
      document.getElementById("reel-progress").style.width = `${frac * 100}%`;
      document.getElementById("reel-time").textContent = `0:${String(Math.floor(state.reelElapsed)).padStart(2, "0")} / 0:${state.reelDuration}`;
      updateReelCaption(ev, state.reelElapsed);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { hideAllModals(); return; }
      if (document.body.classList.contains("state-splash")) {
        if (e.key === "Enter") document.getElementById("btn-enter").click();
        return;
      }
      if (!document.getElementById("dossier-modal").hidden) {
        if (e.key === "ArrowLeft") document.getElementById("btn-dossier-prev").click();
        if (e.key === "ArrowRight") document.getElementById("btn-dossier-next").click();
        return;
      }
      if (e.key === "ArrowLeft") document.getElementById("btn-prev-phase").click();
      if (e.key === "ArrowRight") document.getElementById("btn-next-phase").click();
    });

    let resizeRaf = null;
    window.addEventListener("resize", () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (state.view === "map") renderOverlayCards();
      });
    });
  }

  function init() {
    document.getElementById("splash-bg").style.backgroundImage = `url(${IMGS.splash})`;
    initTheaterMap();
    initPhaseButtons();
    initChartView();
    initStatsModal();
    renderMapPhase();
    bindEvents();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
