/* ==========================================================================
   KOREAN WAR TIMELINE EXPERIENCE — INTERACTIVE APPLICATION ENGINE (V3)
   5th-grade readable, 27 unique events, photo galleries with real credits,
   clear two-sided UN vs. North Korea/China flags, and verified short
   upper-elementary-friendly YouTube video links.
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
  const COMM_CODES = new Set(["DPRK", "PRC", "USSR"]);

  const state = {
    view: "map",
    phaseId: "prewar",
    showArrows: true,
    activeEventId: null,
    photoIdx: 0,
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
    if (xy.length < 2) return "";
    if (xy.length === 2) {
      const [x1, y1] = xy[0], [x2, y2] = xy[1];
      const dx = x2 - x1, dy = y2 - y1;
      const c1x = x1 + dx * 0.35 - dy * 0.12;
      const c1y = y1 + dy * 0.35 + dx * 0.12;
      const c2x = x1 + dx * 0.65 - dy * 0.12;
      const c2y = y1 + dy * 0.65 + dx * 0.12;
      return `M${x1.toFixed(1)},${y1.toFixed(1)} C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    }
    // Smooth Catmull-Rom spline converted to Cubic Bezier segments (passes cleanly through all waypoints)
    const tension = 0.20;
    let d = `M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)}`;
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[Math.max(0, i - 1)];
      const p1 = xy[i];
      const p2 = xy[i + 1];
      const p3 = xy[Math.min(xy.length - 1, i + 2)];
      const c1x = p1[0] + (p2[0] - p0[0]) * tension;
      const c1y = p1[1] + (p2[1] - p0[1]) * tension;
      const c2x = p2[0] - (p3[0] - p1[0]) * tension;
      const c2y = p2[1] - (p3[1] - p1[1]) * tension;
      d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d;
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

    const og = el("radialGradient", { id: "ocean-grad", gradientUnits: "userSpaceOnUse", cx: "662", cy: "348", r: "1450" }, defs);
    el("stop", { offset: "0%", "stop-color": "#5f8ea7" }, og);
    el("stop", { offset: "48%", "stop-color": "#3f697f" }, og);
    el("stop", { offset: "100%", "stop-color": "#264354" }, og);

    const mg = el("radialGradient", { id: "medal-gold", cx: "36%", cy: "30%", r: "70%" }, defs);
    el("stop", { offset: "0%", "stop-color": "#ffebb0" }, mg);
    el("stop", { offset: "58%", "stop-color": "#cfa042" }, mg);
    el("stop", { offset: "100%", "stop-color": "#7b5816" }, mg);

    function makeMarker(id, color, strokeColor) {
      const m = el("marker", { id, viewBox: "0 0 12 12", refX: "8.2", refY: "6", markerWidth: "5.8", markerHeight: "5.8", orient: "auto-start-reverse" }, defs);
      el("path", { d: "M1,1.6 L10.6,6 L1,10.4 L3.4,6 Z", fill: color, stroke: strokeColor, "stroke-width": "0.9", "stroke-linejoin": "round" }, m);
    }
    makeMarker("arrow-un", "#98d4f0", "#11222e");
    makeMarker("arrow-comm", "#f57676", "#2b1111");

    const clip = el("clipPath", { id: "korea-clip" }, defs);
    el("path", { d: GEO.main.paths.north_korea }, clip);
    el("path", { d: GEO.main.paths.south_korea }, clip);

    // Panoramic ocean fills any aspect ratio (ultrawide desktop or tall portrait iPhone)
    el("rect", { x: -1200, y: -700, width: 3680, height: 2080, fill: "url(#ocean-grad)" }, svg);

    const grat = el("g", { opacity: "0.26" }, svg);
    for (let lon = 92; lon <= 162; lon += 2) {
      const [x1, y1] = pMain(lon, 62);
      const [x2, y2] = pMain(lon, 10);
      el("line", { x1, y1, x2, y2, stroke: "#c4dbe3", "stroke-width": lon % 10 === 0 ? "0.9" : "0.55" }, grat);
    }
    for (let lat = 12; lat <= 60; lat += 2) {
      const [x1, y1] = pMain(90, lat);
      const [x2, y2] = pMain(164, lat);
      el("line", { x1, y1, x2, y2, stroke: "#c4dbe3", "stroke-width": lat % 10 === 0 ? "0.9" : "0.55" }, grat);
    }

    const land = el("g", { class: "surrounding-land" }, svg);
    const landAttrs = { fill: "#7d8360", stroke: "rgba(244,234,200,0.48)", "stroke-width": "1.05" };
    if (GEO.main.paths.mongolia) el("path", { d: GEO.main.paths.mongolia, ...landAttrs, fill: "#767c59" }, land);
    el("path", { d: GEO.main.paths.china, ...landAttrs }, land);
    el("path", { d: GEO.main.paths.russia, ...landAttrs, fill: "#717756" }, land);
    el("path", { d: GEO.main.paths.japan, ...landAttrs, fill: "#858b67" }, land);
    if (GEO.main.paths.taiwan) el("path", { d: GEO.main.paths.taiwan, ...landAttrs, fill: "#838965" }, land);

    // Subtle peninsula drop shadow & base landmass
    el("path", { d: GEO.main.paths.north_korea, fill: "#0e161a", transform: "translate(2,3)", opacity: "0.52" }, svg);
    el("path", { d: GEO.main.paths.south_korea, fill: "#0e161a", transform: "translate(2,3)", opacity: "0.52" }, svg);
    el("path", { d: GEO.main.paths.north_korea, fill: "#8d936c" }, svg);
    el("path", { d: GEO.main.paths.south_korea, fill: "#8d936c" }, svg);

    mapGroups.territory = el("g", { "clip-path": "url(#korea-clip)", class: "territory-layer" }, svg);

    const rivers = el("g", { class: "rivers-layer" }, svg);
    DATA.rivers.forEach((r) => el("path", { d: lineToD(r.pts, pMain), class: "river-line" }, rivers));
    const [cx, cy] = pMain(127.20, 40.50);
    el("ellipse", { cx, cy, rx: 3.5, ry: 7.5, transform: `rotate(18 ${cx} ${cy})`, fill: "rgba(130,185,205,0.5)", stroke: "rgba(220,235,240,0.4)", "stroke-width": "0.6" }, rivers);

    const coast = el("g", { fill: "none", stroke: "rgba(255,247,222,0.78)", "stroke-width": "1.15" }, svg);
    el("path", { d: GEO.main.paths.north_korea }, coast);
    el("path", { d: GEO.main.paths.south_korea }, coast);

    const [px1, py38] = pMain(124.2, 38.0);
    const [px2] = pMain(129.8, 38.0);
    el("line", { x1: px1, y1: py38, x2: px2, y2: py38, class: "parallel-line", opacity: "0.72" }, svg);
    const p38t = el("text", { x: px2 + 5, y: py38 - 4, class: "map-city-label", fill: "#e7d8a8" }, svg);
    p38t.textContent = "38°N";

    mapGroups.frontline = el("g", {}, svg);

    const labels = el("g", {}, svg);
    const oLabels = [
      { t: "YELLOW SEA", lon: 123.3, lat: 36.2, rot: -18 },
      { t: "EAST SEA", lon: 132.2, lat: 38.9, rot: 0 },
      { t: "(SEA OF JAPAN)", lon: 132.2, lat: 38.3, rot: 0, sm: true },
      { t: "KOREA STRAIT", lon: 129.6, lat: 34.3, rot: -28 },
      { t: "EAST CHINA SEA", lon: 124.2, lat: 29.2, rot: -10 },
      { t: "PACIFIC OCEAN", lon: 141.5, lat: 34.5, rot: 0 },
      { t: "MANCHURIA", lon: 123.6, lat: 42.1, c: true },
      { t: "CHINA", lon: 120.4, lat: 40.3, c: true },
      { t: "CHINA", lon: 112.5, lat: 34.0, c: true },
      { t: "USSR", lon: 131.8, lat: 43.2, c: true },
      { t: "SIBERIA", lon: 117.5, lat: 48.0, c: true },
      { t: "MONGOLIA", lon: 109.0, lat: 46.2, c: true },
      { t: "JAPAN", lon: 132.4, lat: 34.7, c: true },
      { t: "JAPAN", lon: 139.2, lat: 36.2, c: true },
      { t: "TAIWAN", lon: 120.8, lat: 23.8, c: true }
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

    // Arrows sit ABOVE coastlines, frontlines, labels, and city dots so they are never covered
    mapGroups.arrows = el("g", { class: "campaign-arrow-group" }, svg);

    updateDynamicViewBox();
  }

  function getSvgViewportTransform() {
    const view = document.getElementById("map-view");
    const w = view.clientWidth || window.innerWidth;
    const h = view.clientHeight || window.innerHeight;
    const isPhone = w <= 640;

    let vbX, vbY, vbW, vbH, scale;
    if (isPhone) {
      // Portrait phone: zoom snugly onto the Korean Peninsula while reserving bottom room for the tappable event rail
      const coreW = 485;
      const coreH = 665;
      const railReserve = Math.min(130, h * 0.24);
      const availH = Math.max(200, h - railReserve);
      scale = Math.min(w / coreW, availH / coreH);
      vbW = w / scale;
      vbH = h / scale;
      const centerX = 662;
      const centerY = 348 + (railReserve / 2) / scale;
      vbX = centerX - vbW / 2;
      vbY = centerY - vbH / 2;
    } else {
      // Desktop / tablet / landscape: keep core frame centered on Korea & floating cards, expand viewBox edge-to-edge
      scale = Math.min(w / VW, h / VH);
      vbW = w / scale;
      vbH = h / scale;
      vbX = (VW - vbW) / 2;
      vbY = (VH - vbH) / 2;
    }
    const ox = -vbX * scale;
    const oy = -vbY * scale;
    return { scale, ox, oy, vbX, vbY, vbW, vbH, w, h, isPhone };
  }

  function updateDynamicViewBox() {
    const svg = document.getElementById("theater-map");
    if (!svg) return null;
    const tf = getSvgViewportTransform();
    svg.setAttribute("viewBox", `${tf.vbX.toFixed(1)} ${tf.vbY.toFixed(1)} ${tf.vbW.toFixed(1)} ${tf.vbH.toFixed(1)}`);
    return tf;
  }

  function svgToOverlayPx(sx, sy, tf) {
    return [tf.ox + sx * tf.scale, tf.oy + sy * tf.scale];
  }

  function getPhase(id) {
    return DATA.phases.find((p) => p.id === id) || DATA.phases[0];
  }

  function renderMapPhase() {
    const phase = getPhase(state.phaseId);
    const stage = document.getElementById("stage");
    stage.dataset.phase = phase.id;
    stage.classList.toggle("hide-arrows", !state.showArrows);

    const tg = mapGroups.territory;
    tg.innerHTML = "";
    const baseAlpha = phase.baseOpacity !== undefined ? phase.baseOpacity : 0.92;
    phase.commPolys.forEach((ring) => el("path", { d: polyToD(ring, pMain), fill: "#be3137", opacity: baseAlpha }, tg));
    phase.unPolys.forEach((ring) => el("path", { d: polyToD(ring, pMain), fill: "#3b7ea1", opacity: baseAlpha }, tg));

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
      const d = arrowCurveD(ar.pts, pMain);
      const color = ar.side === "un" ? "#98d4f0" : "#f57676";
      const marker = ar.side === "un" ? "url(#arrow-un)" : "url(#arrow-comm)";
      el("path", {
        d,
        class: "campaign-arrow-halo"
      }, ag);
      el("path", {
        d,
        stroke: color,
        class: "campaign-arrow arrow-animated",
        "stroke-dasharray": ar.dashed ? "6 5" : "10 5",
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
    document.getElementById("phase-banner-sub").textContent = `Tap any card or pin to read what happened, see photos & watch short videos`;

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

    const tf = updateDynamicViewBox() || getSvgViewportTransform();
    const events = DATA.events.filter((e) => e.phases.includes(phase.id));
    const isNarrow = tf.w < 780;
    const rail = document.getElementById("mobile-event-rail");
    if (rail) {
      rail.innerHTML = "";
      rail.scrollLeft = 0;
    }

    // Compute pin positions and gently separate any dots closer than 22px
    const pinPts = events.map((ev) => {
      const [msx, msy] = pMain(ev.lon, ev.lat);
      const [mx, my] = svgToOverlayPx(msx, msy, tf);
      return { x: mx, y: my };
    });
    for (let iter = 0; iter < 12; iter++) {
      for (let i = 0; i < pinPts.length; i++) {
        for (let j = i + 1; j < pinPts.length; j++) {
          const dxp = pinPts[j].x - pinPts[i].x;
          const dyp = pinPts[j].y - pinPts[i].y;
          const dist = Math.hypot(dxp, dyp);
          const minDist = tf.isPhone ? 28 : 23;
          if (dist < minDist) {
            const ang = dist < 0.5 ? (i * 1.7 + j * 0.9) : Math.atan2(dyp, dxp);
            const push = (minDist - dist) * 0.52;
            pinPts[i].x -= Math.cos(ang) * push;
            pinPts[i].y -= Math.sin(ang) * push;
            pinPts[j].x += Math.cos(ang) * push;
            pinPts[j].y += Math.sin(ang) * push;
          }
        }
      }
    }

    events.forEach((ev, idx) => {
      const mx = pinPts[idx].x;
      const my = pinPts[idx].y;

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

      if (rail) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `mobile-event-chip side-${ev.side}`;
        chip.innerHTML = `
          <span class="chip-thumb"><img src="${IMGS[primaryImg]}" alt="" /></span>
          <span class="chip-text">
            <span class="chip-title">${ev.major ? "&#9733; " : ""}${ev.shortTitle}</span>
            <span class="chip-date">${ev.dateLabel}</span>
          </span>
        `;
        chip.addEventListener("click", () => openDossier(ev.id));
        rail.appendChild(chip);
      }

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
    const activeBtn = document.querySelector(".phase-btn.is-active");
    if (activeBtn && activeBtn.scrollIntoView) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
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
     4. 3-PART DOSSIER MODAL (Two-Sided Flags + Photo Gallery + YouTube Link)
     ========================================================================== */
  function getActiveEvent() {
    return DATA.events.find((e) => e.id === state.activeEventId);
  }

  function openDossier(eventId) {
    const idx = DATA.events.findIndex((e) => e.id === eventId);
    if (idx === -1) return;
    const ev = DATA.events[idx];
    state.activeEventId = ev.id;
    state.photoIdx = 0;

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
    const forceUnLbl = document.querySelector(".force-un .force-side-label");
    const forceCommLbl = document.querySelector(".force-comm .force-side-label");
    if (forceUnLbl) forceUnLbl.innerHTML = ev.forcesUnLabel || "UN &amp; South Korea";
    if (forceCommLbl) forceCommLbl.innerHTML = ev.forcesCommLabel || "North Korea &amp; China";

    const prose = document.getElementById("dossier-prose");
    prose.innerHTML = ev.prose.map((p) => `<p>${p}</p>`).join("");
    prose.scrollTop = 0;

    renderDossierPhoto(ev);
    renderTwoSidedFlags(ev);

    // Verified short YouTube video link for upper elementary students
    const vid = (DATA.videos && DATA.videos[ev.video]) || DATA.videos.historyHoppers;
    const vidLink = document.getElementById("dossier-video-link");
    vidLink.href = vid.url;
    document.getElementById("dossier-video-title").innerHTML = vid.title;
    document.getElementById("dossier-video-channel").innerHTML = vid.channel;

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

    const cap = (ev.galleryCaptions && ev.galleryCaptions[safeIdx]) || ev.photoCaption;
    document.getElementById("dossier-photo-caption").innerHTML = cap;
    const cred = imgKey.startsWith("gen_")
      ? "Archival Exhibition Illustration · Korean War Timeline"
      : `Source: ${CREDITS[imgKey] || "U.S. National Archives / Public Domain"}`;
    document.getElementById("dossier-photo-credit").textContent = cred;
  }

  function renderTwoSidedFlags(ev) {
    const unBox = document.getElementById("dossier-flags-un");
    const commBox = document.getElementById("dossier-flags-comm");
    const list = ev.flags || [];

    const unFlags = list.filter((c) => !COMM_CODES.has(c));
    const commFlags = list.filter((c) => COMM_CODES.has(c));

    const toHtml = (codes, emptyMsg) => {
      if (!codes.length) return `<div class="side-none">${emptyMsg}</div>`;
      return codes
        .map((code) => {
          const f = DATA.flags[code];
          return f ? `<div class="flag-item">${f.svg.replace("<svg ", '<svg class="flag-svg" ')}<span class="flag-name">${f.name}</span></div>` : "";
        })
        .join("");
    };

    unBox.innerHTML = toHtml(unFlags, "—");
    commBox.innerHTML = toHtml(commFlags, ev.id === "kw21" ? "All lives lost are remembered here" : "—");
  }

  function renderInsetMap(ev, phase) {
    const svg = document.getElementById("inset-map");
    svg.innerHTML = "";
    const defs = el("defs", {}, svg);
    const clip = el("clipPath", { id: "inset-korea-clip" }, defs);
    el("path", { d: GEO.inset.paths.north_korea }, clip);
    el("path", { d: GEO.inset.paths.south_korea }, clip);

    el("rect", { x: 0, y: 0, width: I_VW, height: I_VH, fill: "#33586b" }, svg);
    el("path", { d: GEO.inset.paths.china, fill: "#7a805d", stroke: "rgba(244,234,200,0.4)", "stroke-width": "0.6" }, svg);
    el("path", { d: GEO.inset.paths.russia, fill: "#707655", stroke: "rgba(244,234,200,0.38)", "stroke-width": "0.6" }, svg);
    el("path", { d: GEO.inset.paths.japan, fill: "#828864", stroke: "rgba(244,234,200,0.4)", "stroke-width": "0.6" }, svg);

    const tg = el("g", { "clip-path": "url(#inset-korea-clip)" }, svg);
    el("path", { d: GEO.inset.paths.north_korea, fill: "#5a5d42" }, tg);
    el("path", { d: GEO.inset.paths.south_korea, fill: "#5a5d42" }, tg);
    phase.commPolys.forEach((r) => el("path", { d: polyToD(r, pInset), fill: "#be3137", opacity: phase.dimLegend ? 0.55 : 0.9 }, tg));
    phase.unPolys.forEach((r) => el("path", { d: polyToD(r, pInset), fill: "#3b7ea1", opacity: phase.dimLegend ? 0.55 : 0.9 }, tg));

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
        "Click any card on the map or switch to the Chart view to read what happened, see which side each country fought on, view real photos, and open a short YouTube video."
      ],
      stats: [
        { val: phase.shortLabel, lbl: "Chapter" },
        { val: String(DATA.events.filter((e) => e.phases.includes(phase.id)).length), lbl: "Event Stories" },
        { val: `${DATA.events.length} Total`, lbl: "From 1945–Today" }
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
      <p>The Korean War brought <strong>21 countries</strong> from the United Nations together to help South Korea. On the other side were North Korea, China, and pilots from the Soviet Union. Exact totals are hard to know for sure, so historians use their best estimates.</p>
      <div class="coalition-grid">
        <div class="data-panel"><h3>UN &amp; South Korea</h3>${renderRows(DATA.casualties.un, "fill-un")}</div>
        <div class="data-panel"><h3>North Korea, China &amp; USSR</h3>${renderRows(DATA.casualties.comm, "fill-comm")}</div>
      </div>
      <div class="data-panel" style="margin-top:14px;"><h3>Everyday People (Civilians)</h3>${renderRows(DATA.casualties.civ, "fill-civ")}</div>
      <div class="stats-note">Source note: Numbers come from the U.S. Army Center of Military History, the American Battle Monuments Commission, and Korean War history books.</div>
    `;
  }

  function showModal(id) { document.getElementById(id).hidden = false; }
  function hideModal(id) { document.getElementById(id).hidden = true; }
  function hideAllModals() {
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
      requestAnimationFrame(() => { updateDynamicViewBox(); renderOverlayCards(); });
      setTimeout(() => renderOverlayCards(), 240);
    });
    document.getElementById("btn-start-over").addEventListener("click", () => {
      hideAllModals();
      setView("map");
      selectPhase("prewar", false);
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

    // Archival Photo Gallery arrows
    document.getElementById("btn-photo-prev").addEventListener("click", () => {
      const ev = getActiveEvent(); if (!ev) return;
      state.photoIdx--; renderDossierPhoto(ev);
    });
    document.getElementById("btn-photo-next").addEventListener("click", () => {
      const ev = getActiveEvent(); if (!ev) return;
      state.photoIdx++; renderDossierPhoto(ev);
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
    const handleViewportChange = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        updateDynamicViewBox();
        if (state.view === "map") renderOverlayCards();
      });
    };
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("orientationchange", () => setTimeout(handleViewportChange, 160));
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", handleViewportChange);
    }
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
