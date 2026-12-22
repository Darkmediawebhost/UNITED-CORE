/* Interactive Taste Canvas runtime (pan, zoom, drag pieces, solo view, Shadow DOM isolation) */
(() => {
  const setups = new Map();
  const cleanups = new Map();
  const STORAGE_KEY = `taste-canvas:${location.pathname}`;

  window.taste = {
    setup(id, fn) {
      setups.set(id, fn);
    },
  };

  function loadLayout() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveLayout(layout) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }

  function copyText(text, btn) {
    const prev = btn.textContent;
    const done = () => {
      btn.textContent = "Copied";
      btn.dataset.copied = "1";
      window.setTimeout(() => {
        btn.textContent = prev;
        delete btn.dataset.copied;
      }, 1100);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
      done();
    }
  }

  function injectCanvasStyles() {
    if (document.getElementById("taste-canvas-styles")) return;
    const style = document.createElement("style");
    style.id = "taste-canvas-styles";
    style.textContent = `
      :root {
        --canvas: #141416;
        --canvas-ink: #9A9EA4;
        --canvas-ink-strong: #F2F2F0;
        --canvas-panel: rgba(24, 25, 28, 0.94);
        --canvas-line: rgba(255, 255, 255, 0.11);
      }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: var(--canvas);
        color: var(--canvas-ink-strong);
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .tc-viewport {
        position: fixed;
        inset: 0;
        overflow: hidden;
        cursor: grab;
        touch-action: none;
        background-image:
          radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0);
        background-size: 28px 28px;
      }
      .tc-viewport.tc-panning { cursor: grabbing; }
      .tc-world {
        position: absolute;
        top: 0;
        left: 0;
        transform-origin: 0 0;
        will-change: transform;
      }
      .tc-header-card {
        position: absolute;
        left: 48px;
        top: 40px;
        width: 1360px;
        padding: 20px 24px;
        border: 1px solid var(--canvas-line);
        background: var(--canvas-panel);
        color: var(--canvas-ink-strong);
        font-size: 12.5px;
        line-height: 1.55;
      }
      .tc-header-top {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--canvas-line);
        margin-bottom: 12px;
      }
      .tc-header-title {
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--canvas-ink-strong);
      }
      .tc-header-feels {
        color: var(--canvas-ink);
        font-size: 12.5px;
      }
      .tc-header-grid {
        display: grid;
        grid-template-columns: 1.55fr 1fr;
        gap: 20px;
      }
      .tc-rule-label {
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--canvas-ink);
        margin-bottom: 4px;
      }
      .tc-rules-list {
        margin: 0;
        padding: 0;
        list-style: none;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11.5px;
        line-height: 1.65;
        color: var(--canvas-ink-strong);
      }
      .tc-meta-line {
        font-size: 11.5px;
        color: var(--canvas-ink);
        margin: 0 0 6px;
        line-height: 1.5;
      }
      .tc-meta-line strong {
        color: var(--canvas-ink-strong);
        font-weight: 600;
      }
      .tc-piece {
        position: absolute;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .tc-piece-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        user-select: none;
      }
      .tc-piece-name {
        background: transparent;
        border: 0;
        padding: 2px 4px 2px 0;
        color: var(--canvas-ink);
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.02em;
        cursor: pointer;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: color 120ms ease;
      }
      .tc-piece-name:hover,
      .tc-piece-name:focus-visible {
        color: var(--canvas-ink-strong);
        outline: 1px solid var(--canvas-line);
        outline-offset: 2px;
      }
      .tc-piece-name[data-copied="1"] {
        color: #F4AF1A;
      }
      .tc-piece-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .tc-handle {
        width: 24px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--canvas-line);
        background: var(--canvas-panel);
        color: var(--canvas-ink);
        cursor: move;
        font-size: 10px;
        padding: 0;
        transition: color 120ms ease, border-color 120ms ease;
      }
      .tc-handle:hover,
      .tc-handle:focus-visible {
        color: var(--canvas-ink-strong);
        border-color: var(--canvas-ink);
        outline: none;
      }
      .tc-solo-link {
        color: var(--canvas-ink);
        text-decoration: none;
        font-size: 10.5px;
        padding: 2px 6px;
        border: 1px solid var(--canvas-line);
        background: var(--canvas-panel);
        transition: color 120ms ease, border-color 120ms ease;
      }
      .tc-solo-link:hover {
        color: var(--canvas-ink-strong);
        border-color: var(--canvas-ink);
      }
      .tc-frame {
        position: relative;
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.38);
        border: 1px solid var(--canvas-line);
        background: transparent;
        overflow: hidden;
      }
      .tc-hud {
        position: fixed;
        right: 16px;
        bottom: 16px;
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px;
        border: 1px solid var(--canvas-line);
        background: var(--canvas-panel);
        backdrop-filter: blur(8px);
        z-index: 9999;
      }
      .tc-hud button,
      .tc-hud a {
        height: 28px;
        min-width: 28px;
        padding: 0 8px;
        border: 0;
        background: transparent;
        color: var(--canvas-ink-strong);
        font-size: 11.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        transition: background 120ms ease, color 120ms ease;
      }
      .tc-hud button:hover,
      .tc-hud a:hover {
        background: rgba(255, 255, 255, 0.08);
      }
      .tc-hud .tc-zoom-readout {
        min-width: 48px;
        text-align: center;
        font-size: 11px;
        color: var(--canvas-ink);
        font-variant-numeric: tabular-nums;
      }
      .tc-solo-page {
        position: fixed;
        inset: 0;
        overflow: auto;
        display: grid;
        place-items: center;
        padding: 48px;
        background: var(--canvas);
      }
      .tc-solo-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `;
    document.head.appendChild(style);
  }

  function mountPiece(template) {
    const id = template.id;
    const name = template.getAttribute("data-name") || id;
    const w = Number(template.getAttribute("data-w")) || 400;
    const hAttr = template.getAttribute("data-h");
    const h = hAttr ? Number(hAttr) : null;

    const card = document.createElement("section");
    card.className = "tc-piece";
    card.dataset.pieceId = id;
    card.style.width = `${w}px`;

    const bar = document.createElement("div");
    bar.className = "tc-piece-bar";

    const nameBtn = document.createElement("button");
    nameBtn.type = "button";
    nameBtn.className = "tc-piece-name";
    nameBtn.textContent = name;
    nameBtn.title = "Click to copy piece id";
    nameBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      copyText(id, nameBtn);
    });

    const actions = document.createElement("div");
    actions.className = "tc-piece-actions";

    const soloLink = document.createElement("a");
    soloLink.className = "tc-solo-link";
    soloLink.href = `?solo=${encodeURIComponent(id)}`;
    soloLink.textContent = "Solo";
    soloLink.title = "Open this piece alone";
    soloLink.addEventListener("pointerdown", (e) => e.stopPropagation());

    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "tc-handle";
    handle.setAttribute("aria-label", `Move ${name}`);
    handle.title = "Drag or use arrow keys to move";
    handle.textContent = "⠿";

    actions.appendChild(soloLink);
    actions.appendChild(handle);
    bar.appendChild(nameBtn);
    bar.appendChild(actions);

    const frame = document.createElement("div");
    frame.className = "tc-frame";
    frame.style.width = `${w}px`;
    if (h) frame.style.height = `${h}px`;

    const host = document.createElement("div");
    host.style.width = "100%";
    host.style.height = h ? "100%" : "auto";
    const shadow = host.attachShadow({ mode: "open" });

    const baseReset = document.createElement("style");
    baseReset.textContent = `
      :host {
        display: block;
        width: 100%;
        box-sizing: border-box;
        font-family: var(--taste-sans, "Play", Helvetica, Arial, sans-serif);
      }
      *, *::before, *::after { box-sizing: border-box; }
    `;
    shadow.appendChild(baseReset);
    shadow.appendChild(template.content.cloneNode(true));

    frame.appendChild(host);
    card.appendChild(bar);
    card.appendChild(frame);

    const setupFn = setups.get(id);
    if (setupFn) {
      try {
        const cleanup = setupFn(shadow);
        if (typeof cleanup === "function") {
          cleanups.set(id, cleanup);
        }
      } catch (err) {
        console.error(`taste.setup(${id}) failed:`, err);
      }
    }

    return { id, name, w, h, card, handle, frame };
  }

  function buildHeaderCard() {
    const headerTpl = document.getElementById("taste-header");
    if (!headerTpl) return null;
    const card = document.createElement("div");
    card.className = "tc-header-card";
    card.appendChild(headerTpl.content.cloneNode(true));
    return card;
  }

  function init() {
    injectCanvasStyles();
    const params = new URLSearchParams(location.search);
    const soloId = params.get("solo");
    const templates = Array.from(document.querySelectorAll("template[id]")).filter(
      (t) => t.id !== "taste-header"
    );

    if (soloId) {
      const target = templates.find((t) => t.id === soloId);
      if (target) {
        const wrap = document.createElement("div");
        wrap.className = "tc-solo-page";
        const inner = document.createElement("div");
        inner.className = "tc-solo-wrap";
        const piece = mountPiece(target);
        piece.card.style.position = "relative";
        const back = document.createElement("a");
        back.href = location.pathname;
        back.textContent = "← Back to Canvas";
        back.style.cssText =
          "color: var(--canvas-ink); text-decoration: none; font-size: 12px; font-weight: 600;";
        inner.appendChild(back);
        inner.appendChild(piece.card);
        wrap.appendChild(inner);
        document.body.appendChild(wrap);
        return;
      }
    }

    const viewport = document.createElement("div");
    viewport.className = "tc-viewport";
    const world = document.createElement("div");
    world.className = "tc-world";
    viewport.appendChild(world);
    document.body.appendChild(viewport);

    const headerCard = buildHeaderCard();
    let cursorY = 48;
    if (headerCard) {
      world.appendChild(headerCard);
      cursorY = 40 + (headerCard.offsetHeight || 190) + 44;
    }

    const saved = loadLayout();
    const MARGIN_X = 48;
    const GAP_X = 40;
    const GAP_Y = 48;
    const ROW_MAX_W = 1408;

    const pieces = templates.map((tpl) => {
      const mounted = mountPiece(tpl);
      world.appendChild(mounted.card);
      return {
        ...mounted,
        dataX: tpl.getAttribute("data-x"),
        dataY: tpl.getAttribute("data-y"),
      };
    });

    // Pack in rows if no saved or explicit data-x/data-y
    const packAll = (ignoreSaved = false) => {
      let x = MARGIN_X;
      let y = cursorY;
      let rowH = 0;

      pieces.forEach((p) => {
        const s = !ignoreSaved && saved[p.id];
        if (s && Number.isFinite(s.x) && Number.isFinite(s.y)) {
          p.x = s.x;
          p.y = s.y;
        } else if (!ignoreSaved && p.dataX !== null && p.dataY !== null) {
          p.x = Number(p.dataX);
          p.y = Number(p.dataY);
        } else {
          if (x > MARGIN_X && x + p.w > ROW_MAX_W + MARGIN_X) {
            x = MARGIN_X;
            y += rowH + GAP_Y;
            rowH = 0;
          }
          p.x = x;
          p.y = y;
          const measuredH = p.card.offsetHeight || p.h || 260;
          rowH = Math.max(rowH, measuredH);
          x += p.w + GAP_X;
        }
        p.card.style.left = `${p.x}px`;
        p.card.style.top = `${p.y}px`;
      });
    };

    // Wait a frame for layout measurements of auto-height pieces
    requestAnimationFrame(() => {
      packAll(false);
      fitToView();
    });

    // Camera state
    const cam = { x: 24, y: 24, z: 0.72 };
    const zoomReadout = document.createElement("span");
    zoomReadout.className = "tc-zoom-readout";

    const applyCam = () => {
      cam.z = Math.min(2.5, Math.max(0.2, cam.z));
      world.style.transform = `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.z})`;
      zoomReadout.textContent = `${Math.round(cam.z * 100)}%`;
    };

    const fitToView = () => {
      let minX = MARGIN_X;
      let minY = 40;
      let maxX = headerCard ? 48 + (headerCard.offsetWidth || 1360) : 1408;
      let maxY = headerCard ? 40 + (headerCard.offsetHeight || 190) : 400;

      pieces.forEach((p) => {
        minX = Math.min(minX, p.x);
        minY = Math.min(minY, p.y);
        maxX = Math.max(maxX, p.x + p.w);
        maxY = Math.max(maxY, p.y + (p.card.offsetHeight || p.h || 260));
      });

      const contentW = Math.max(300, maxX - minX + 96);
      const contentH = Math.max(300, maxY - minY + 96);
      const scale = Math.min(
        window.innerWidth / contentW,
        window.innerHeight / contentH,
        1
      );
      cam.z = Math.max(0.25, scale);
      cam.x = (window.innerWidth - (maxX - minX) * cam.z) / 2 - minX * cam.z;
      cam.y = Math.max(16, (window.innerHeight - (maxY - minY) * cam.z) / 2 - minY * cam.z);
      applyCam();
    };

    const resetAll = () => {
      localStorage.removeItem(STORAGE_KEY);
      Object.keys(saved).forEach((k) => delete saved[k]);
      packAll(true);
      cam.x = 24;
      cam.y = 24;
      cam.z = 1;
      applyCam();
    };

    // Drag individual pieces via handle
    pieces.forEach((p) => {
      p.handle.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        p.handle.setPointerCapture(e.pointerId);
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = p.x;
        const origY = p.y;

        const onMove = (ev) => {
          p.x = Math.round(origX + (ev.clientX - startX) / cam.z);
          p.y = Math.round(origY + (ev.clientY - startY) / cam.z);
          p.card.style.left = `${p.x}px`;
          p.card.style.top = `${p.y}px`;
        };
        const onUp = () => {
          p.handle.removeEventListener("pointermove", onMove);
          p.handle.removeEventListener("pointerup", onUp);
          saved[p.id] = { x: p.x, y: p.y };
          saveLayout(saved);
        };
        p.handle.addEventListener("pointermove", onMove);
        p.handle.addEventListener("pointerup", onUp);
      });

      p.handle.addEventListener("keydown", (e) => {
        const step = e.shiftKey ? 24 : 8;
        if (e.key === "ArrowLeft") p.x -= step;
        else if (e.key === "ArrowRight") p.x += step;
        else if (e.key === "ArrowUp") p.y -= step;
        else if (e.key === "ArrowDown") p.y += step;
        else return;
        e.preventDefault();
        p.card.style.left = `${p.x}px`;
        p.card.style.top = `${p.y}px`;
        saved[p.id] = { x: p.x, y: p.y };
        saveLayout(saved);
      });
    });

    // Pan empty space / Space-drag / middle-drag
    let spaceDown = false;
    let panning = false;
    let panStart = { x: 0, y: 0, cx: 0, cy: 0 };

    window.addEventListener("keydown", (e) => {
      if (e.code === "Space" && e.target === document.body) {
        spaceDown = true;
      } else if (e.key === "+" || e.key === "=") {
        cam.z *= 1.12;
        applyCam();
      } else if (e.key === "-") {
        cam.z /= 1.12;
        applyCam();
      } else if (e.key === "1") {
        fitToView();
      } else if (e.key === "0") {
        cam.x = 24;
        cam.y = 24;
        cam.z = 1;
        applyCam();
      }
    });
    window.addEventListener("keyup", (e) => {
      if (e.code === "Space") spaceDown = false;
    });

    viewport.addEventListener("pointerdown", (e) => {
      const isEmpty = e.target === viewport || e.target === world;
      const isMiddle = e.button === 1;
      if (!isEmpty && !isMiddle && !spaceDown) return;
      panning = true;
      viewport.classList.add("tc-panning");
      panStart = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y };
    });
    window.addEventListener("pointermove", (e) => {
      if (!panning) return;
      cam.x = panStart.cx + (e.clientX - panStart.x);
      cam.y = panStart.cy + (e.clientY - panStart.y);
      applyCam();
    });
    window.addEventListener("pointerup", () => {
      panning = false;
      viewport.classList.remove("tc-panning");
    });

    // Wheel pan & Ctrl/Cmd zoom
    viewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        if (e.ctrlKey || e.metaKey) {
          const factor = e.deltaY < 0 ? 1.09 : 1 / 1.09;
          const prevZ = cam.z;
          cam.z = Math.min(2.5, Math.max(0.2, cam.z * factor));
          const ratio = cam.z / prevZ;
          cam.x = e.clientX - (e.clientX - cam.x) * ratio;
          cam.y = e.clientY - (e.clientY - cam.y) * ratio;
        } else {
          cam.x -= e.deltaX;
          cam.y -= e.deltaY;
        }
        applyCam();
      },
      { passive: false }
    );

    // Compact Canvas HUD
    const hud = document.createElement("div");
    hud.className = "tc-hud";
    const mkBtn = (label, title, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.title = title;
      b.addEventListener("click", onClick);
      return b;
    };
    hud.appendChild(mkBtn("−", "Zoom out (-)", () => { cam.z /= 1.15; applyCam(); }));
    hud.appendChild(zoomReadout);
    hud.appendChild(mkBtn("+", "Zoom in (+)", () => { cam.z *= 1.15; applyCam(); }));
    hud.appendChild(mkBtn("Fit", "Fit all pieces (1)", fitToView));
    hud.appendChild(mkBtn("Reset", "Reset positions & zoom (0)", resetAll));
    document.body.appendChild(hud);
  }

  window.addEventListener("beforeunload", () => {
    cleanups.forEach((fn) => fn());
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
