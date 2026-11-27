const NS = "http://www.w3.org/2000/svg";
export const positions = [
  [96, 340],
  [185, 278],
  [253, 176],
  [275, 348],
  [351, 423],
  [485, 442],
  [364, 229],
  [436, 157],
  [390, 82],
  [548, 74],
  [506, 221],
  [553, 284],
  [620, 326],
  [680, 378],
  [632, 442],
  [761, 433],
  [788, 299],
  [677, 163],
  [746, 97],
  [824, 182],
  [864, 110],
  [892, 54],
  [967, 102],
];
// Keep the overview's branches in three lanes when the same graph is tall.
export const portraitFrame = { width: 440, height: 960, centerY: 480 };
export const portraitPositions = [
  [520, 44], [520, 121], [376, 198], [664, 198], [664, 275], [664, 352],
  [520, 275], [520, 352], [376, 275], [376, 352], [520, 429], [520, 506],
  [664, 506], [664, 583], [520, 583], [520, 660], [376, 660], [520, 737],
  [664, 737], [664, 814], [520, 814], [376, 891], [520, 891],
];
export function svg(tag, attrs = {}, children = []) {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  el.append(...children);
  return el;
}
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
// Measure with the actual SVG font so English names and Chinese labels can
// share the available space without splitting words at an arbitrary count.
function wrapLabel(text, value, width, size, above, maxLines = 3) {
  const tokens=value.match(/[\p{Script=Han}]|[^\s\p{Script=Han}]+|\s+/gu)||[];
  const rows=[];
  let line="";
  const fits=s=>{text.textContent=s;return text.getComputedTextLength()<=width;};
  for(const token of tokens){
    if(line.trim() && !fits((line+token).trim())){
      rows.push(line.trim());
      line="";
    }
    line+=token;
  }
  if(line.trim())rows.push(line.trim());
  const visible=rows.slice(0,maxLines);
  text.replaceChildren(...visible.map((row,i)=>{
    let shown=row;
    if (!fits(row) || (i === maxLines - 1 && rows.length > maxLines)) {
      const chars=Array.from(row);
      while(chars.length&&!fits(chars.join("")+"…"))chars.pop();
      shown=chars.join("").trimEnd()+"…";
    }
    return svg("tspan",{x:0,dy:i===0?(above?-(visible.length-1)*size*1.12:0):size*1.12},[shown]);
  }));
}
export function createChart({
  root,
  stars,
  lines,
  onStar,
  onOpen,
  onEdge,
  onZoom,
  onResize,
}) {
  let scale = 1,
    cx = 520,
    cy = 252,
    base = 1,
    sourceMode = false,
    frame;
  let point = { x: 520, y: 252 },
    active = "",
    drag,
    didDrag = false,
    pinch;
  const fingers = new Map();
  let lastTap;
  let renderedSize = "";
  const size = () => root.clientWidth + "x" + root.clientHeight;
  // A first click can move a neighbouring star into the centre. Recognise
  // the second click at its original screen position, even over empty space.
  root.addEventListener(
    "click",
    (evt) => {
      if (
        sourceMode ||
        didDrag ||
        !lastTap ||
        active !== lastTap.id ||
        performance.now() - lastTap.time >= 480 ||
        Math.hypot(evt.clientX - lastTap.x, evt.clientY - lastTap.y) >= 18
      )
        return;
      const id = lastTap.id;
      lastTap = null;
      evt.stopPropagation();
      onOpen(id);
    },
    true,
  );
  const world = () => ({
    w: root.clientWidth / (base * scale),
    h: root.clientHeight / (base * scale),
  });
  function paint() {
    const { w, h } = world();
    root.setAttribute("viewBox", [cx - w / 2, cy - h / 2, w, h].join(" "));
    root.classList.toggle("closeup", scale * base > 1.45);
    onZoom(scale);
  }
  function fit() {
    const w = root.clientWidth,
      h = root.clientHeight;
    if (!w || !h) return;
    const width = frame?.width ?? (sourceMode ? (w < 540 ? 440 : 950) : w < 540 ? 440 : 1040);
    const height = frame?.height ?? (sourceMode ? 515 : 525);
    base = Math.min(w / width, h / height);
    scale = 1;
    cx = 520;
    cy = frame?.centerY ?? 252;
    paint();
  }
  function zoom(factor, x = root.clientWidth / 2, y = root.clientHeight / 2) {
    const before = scale;
    scale = clamp(scale * factor, 0.7, Math.max(4, 2.5 / base));
    const delta = (1 / before - 1 / scale) / base;
    cx += (x - root.clientWidth / 2) * delta;
    cy += (y - root.clientHeight / 2) * delta;
    paint();
  }
  function render({
    objects,
    edges,
    focus,
    source,
    reset,
    selectedEdge,
    upstream,
    guides = [],
    frame: nextFrame,
  }) {
    const changed = focus !== active;
    const nextSize = size();
    const resized = renderedSize !== nextSize;
    renderedSize = nextSize;
    active = focus;
    const lookup = new Map(objects.map((o) => [o.id, o]));
    point = lookup.get(active) || point;
    if (source !== sourceMode || frame !== nextFrame || resized || reset || (source && changed)) {
      sourceMode = source;
      frame = nextFrame;
      fit();
    } else if (changed && !source) {
      const { w, h } = world();
      if (
        Math.abs(point.x - cx) > w * 0.49 ||
        Math.abs(point.y - cy) > h * 0.49
      ) {
        cx = point.x;
        cy = point.y;
        paint();
      }
    }
    stars.replaceChildren();
    lines.replaceChildren();
    for (const guide of guides)
      stars.append(
        svg(
          "text",
          {
            x: guide.x,
            y: guide.y,
            class: "route-guide",
            "text-anchor": "middle",
            "aria-hidden": "true",
          },
          [guide.text],
        ),
      );
    const narrow = root.clientWidth < 540;
    const pairKey = ({ from, to }) => from < to ? from + "\u0000" + to : to + "\u0000" + from;
    const parallelEdges = Map.groupBy(edges, pairKey);
    for (const e of edges) {
      const a = lookup.get(e.from),
        b = lookup.get(e.to);
      if (!a || !b) continue;
      const dx = b.x - a.x,
        dy = b.y - a.y,
        len = Math.hypot(dx, dy) || 1;
      const s = 14 / len,
        t = 1 - 14 / len;
      const peers = parallelEdges.get(pairKey(e));
      const offset = (peers.indexOf(e) - (peers.length - 1) / 2) * (28 / base);
      const bend = offset * (e.from < e.to ? 1 : -1);
      const start = `M${a.x + dx * s},${a.y + dy * s}`;
      const end = `${a.x + dx * t},${a.y + dy * t}`;
      let d = bend
        ? `${start} Q${(a.x + b.x) / 2 - dy * bend / len},${(a.y + b.y) / 2 + dx * bend / len} ${end}`
        : `${start} L${end}`;
      // Bypass intermediate stars when a long edge shares their column.
      if (frame && dx === 0 && objects.some((p) =>
        p.x === a.x && p.y > Math.min(a.y, b.y) && p.y < Math.max(a.y, b.y))) {
        const side = a.x < 520 ? -1 : 1;
        const lane = a.x + 67 * side;
        d = `M${a.x + 14 * side},${a.y} H${lane} V${b.y} H${b.x + 14 * side}`;
      }
      const lit = selectedEdge
        ? selectedEdge === e
        : upstream?.size
          ? upstream.has(a.id) && upstream.has(b.id)
          : !source && (a.id === active || b.id === active);
      const proof = e.relation === "feeds";
      const g = svg("g", {
        class: "link-object " + (proof ? "proof-link" : "evidence-link"),
        role: "button",
        tabindex: "-1",
        "aria-label": e.label,
      });
      g.append(
        svg("title", {}, [e.label]),
        svg("path", {
          d,
          class: "thread" + (lit ? " lit" : ""),
          ...(proof ? { "marker-end": "url(#arrow)" } : { "stroke-dasharray": "5 4" }),
        }),
        svg("path", { d, class: "thread-hit" }),
      );
      if (source && !narrow && edges.length <= 4) {
        g.append(
          svg(
            "text",
            {
              x: (a.x + b.x) / 2 + 6,
              y: (a.y + b.y) / 2 - 6,
              class: "line-caption",
              "text-anchor": Math.abs(dx) < 35 ? "start" : "middle",
            },
            [e.caption],
          ),
        );
      }
      g.addEventListener("click", () => {
        if (!didDrag) onEdge(e);
      });
      lines.append(g);
    }
    const ordered = objects
      .filter((o) => o.id !== focus)
      .concat(lookup.has(focus) ? [lookup.get(focus)] : []);
    for (const o of ordered) {
      const chosen = o.id === focus,
        r = (chosen ? 5.8 : o.major ? 4.2 : 3) / Math.max(base, .65);
      const g = svg("g", {
        class: "celestial" + (chosen ? " active" : "") + (o.visited ? " visited" : ""),
        transform: `translate(${o.x} ${o.y})`,
        role: "button",
        tabindex: "0",
        "data-node": o.id,
        "aria-label": o.full,
        "aria-pressed": chosen,
        style: "--c:" + o.color,
      });
      if (upstream?.size && !upstream.has(o.id)) g.style.opacity = ".4";
      g.append(
        svg("title", {}, [o.full]),
        svg("circle", { r, class: "star-core" }),
      );
      if (chosen) g.append(svg("circle", { r: r + 5 / Math.max(base, .65), class: "reticle" }));
      const anchor = o.align || "middle",
        ty = o.above ? -r - 9 : r + 16;
      const label = svg(
          "text",
          {
            "text-anchor": anchor,
            x: anchor === "start" ? 8 : anchor === "end" ? -8 : 0,
            y: ty,
            class: chosen || o.major ? "" : "secondary",
          },
          [o.short],
        );
      const fontSize = clamp(12.5 / base, 14, 27);
      label.classList.add("wrapped-label");
      label.style.setProperty("--label-size", fontSize + "px");
      g.append(label);
      if (!o.major && !chosen && o.num)
        g.append(svg("text", { x: 8, y: -6, class: "tiny" }, [o.num]));
      const separation = Math.min(...objects
        .filter((other) => other.id !== o.id)
        .map((other) => Math.hypot(other.x - o.x, other.y - o.y)));
      const hitRadius = Math.min((narrow ? 20 : 15) / base, separation / 2 - 2);
      g.append(svg("circle", { class: "hit", r: hitRadius }));
      g.addEventListener("click", (evt) => {
        if (didDrag) {
          lastTap = null;
          return;
        }
        const now = performance.now();
        lastTap = source
          ? null
          : { id: o.id, time: now, x: evt.clientX, y: evt.clientY };
        onStar(o.id);
      });
      g.addEventListener("keydown", (evt) => {
        if (["Enter", " "].includes(evt.key)) {
          evt.preventDefault();
          lastTap = null;
          if (evt.key === "Enter" && !source) onOpen(o.id);
          else if (onStar(o.id)) return;
          stars
            .querySelector('[aria-pressed="true"]')
            ?.focus({ preventScroll: true });
        }
      });
      stars.append(g);
      if (narrow || source || guides.length) {
        const toEdge = root.clientWidth / base - 2 * Math.abs(o.x - 520) - 12;
        const nearby = objects.filter((p) =>
          p.id !== o.id && Math.abs(p.y - o.y) < fontSize * 1.6);
        const width = Math.min(
          narrow ? 130 : source ? 218 : 240,
          toEdge,
          ...nearby.map((p) => Math.abs(p.x - o.x) - 12),
        );
        wrapLabel(label, o.short, Math.max(44, width), fontSize, o.above, narrow ? 2 : 3);
      }
    }
  }
  function local(e) {
    const rect = root.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  root.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const p = local(e);
      zoom(Math.exp(-clamp(e.deltaY, -100, 100) * 0.0025), p.x, p.y);
    },
    { passive: false },
  );
  root.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const p = local(e);
    fingers.set(e.pointerId, p);
    didDrag = false;
    drag = { ...p, cx, cy };
    if (fingers.size === 2) {
      const [a, b] = [...fingers.values()];
      pinch = Math.hypot(a.x - b.x, a.y - b.y);
    }
  });
  root.addEventListener("pointermove", (e) => {
    if (!fingers.has(e.pointerId)) return;
    const p = local(e);
    fingers.set(e.pointerId, p);
    if (fingers.size === 2) {
      const [a, b] = [...fingers.values()],
        dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch > 0 && dist > 0)
        zoom(dist / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
      pinch = dist;
      didDrag = true;
      return;
    }
    if (!drag) return;
    const dx = p.x - drag.x,
      dy = p.y - drag.y;
    if (e.pointerType === "touch" && !didDrag && Math.abs(dy) > Math.abs(dx)) return;
    if (Math.abs(dx) + Math.abs(dy) > 5 || didDrag) {
      didDrag = true;
      root.setPointerCapture(e.pointerId);
      root.classList.add("drag");
      cx = drag.cx - dx / (base * scale);
      cy = drag.cy - dy / (base * scale);
      paint();
    }
  });
  function release(e) {
    fingers.delete(e.pointerId);
    drag = null;
    pinch = null;
    root.classList.remove("drag");
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  root.addEventListener("pointerleave", (e) => {
    if (!root.hasPointerCapture(e.pointerId)) release(e);
  });
  new ResizeObserver(() => {
    if (size() !== renderedSize) onResize();
  }).observe(root);
  return { render, zoom, fit };
}
