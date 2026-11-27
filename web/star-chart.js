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
export function svg(tag, attrs = {}, children = []) {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  el.append(...children);
  return el;
}
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
// Measure with the actual SVG font so English names and Chinese labels can
// share the available space without splitting words at an arbitrary count.
function wrapLabel(text, value, width, size, above) {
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
  const visible=rows.slice(0,3);
  text.replaceChildren(...visible.map((row,i)=>{
    let shown=row;
    if(!fits(row)||i===2&&rows.length>3){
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
  grid,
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
    sourceMode = false;
  let point = { x: 520, y: 252 },
    active = "",
    drag,
    didDrag = false,
    pinch;
  const fingers = new Map();
  let lastTap;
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
    base = sourceMode
      ? Math.min(w / (w < 540 ? 490 : 950), h / 515)
      : Math.min(w / (w < 540 || w / h < 1.25 ? 440 : 1040), h / 525);
    scale = 1;
    cx = 520;
    cy = 252;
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
  }) {
    const changed = focus !== active;
    active = focus;
    const lookup = new Map(objects.map((o) => [o.id, o]));
    point = lookup.get(active) || point;
    if (source !== sourceMode || reset || (source && changed)) {
      sourceMode = source;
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
    for (const e of edges) {
      const a = lookup.get(e.from),
        b = lookup.get(e.to);
      if (!a || !b) continue;
      const dx = b.x - a.x,
        dy = b.y - a.y,
        len = Math.hypot(dx, dy) || 1;
      const s = 14 / len,
        t = 1 - 14 / len;
      const d =
        "M" +
        (a.x + dx * s) +
        "," +
        (a.y + dy * s) +
        " L" +
        (a.x + dx * t) +
        "," +
        (a.y + dy * t);
      const lit = selectedEdge
        ? selectedEdge === e
        : upstream?.size
          ? upstream.has(a.id) && upstream.has(b.id)
          : !source && (a.id === active || b.id === active);
      const g = svg("g", {
        class: "link-object",
        role: "button",
        tabindex: "-1",
        "aria-label": e.label,
        style:
          "--edge:" +
          (lit
            ? "#ffe1a6"
            : source
              ? a.id === active
                ? b.color
                : a.color
              : "#b8cadd"),
      });
      const dashed = [
        "cites",
        "note",
        "published-in",
        "documented-in",
        "declared-in",
      ].includes(e.relation);
      g.append(
        svg("title", {}, [e.label]),
        svg("path", {
          d,
          class: "thread" + (lit ? " lit" : ""),
          "stroke-dasharray": dashed ? "4 3" : "none",
          "marker-end": "url(#arrow)",
        }),
        svg("path", { d, class: "thread-hit" }),
      );
      if (source && edges.length <= 4) {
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
      if (lit && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
        g.append(
          svg("circle", { r: 1.9, class: "traveller" }, [
            svg("animateMotion", {
              dur: "3.5s",
              repeatCount: "indefinite",
              path: d,
            }),
          ]),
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
        r = chosen ? 6.5 : o.major ? 5.2 : 3.6;
      const g = svg("g", {
        class: "celestial" + (chosen ? " active" : ""),
        transform: `translate(${o.x} ${o.y})`,
        role: "button",
        tabindex: "0",
        "aria-label": o.full,
        "aria-pressed": chosen,
        style: "--c:" + o.color,
      });
      if (upstream?.size && !upstream.has(o.id)) g.style.opacity = ".4";
      const flare = chosen ? 26 : o.major ? 16 : 8;
      g.append(
        svg("title", {}, [o.full]),
        svg("circle", { r: flare * 1.6, fill: o.color, opacity: ".07" }),
        svg("circle", { r: flare * 1.1, fill: "url(#halo)", class: "halo" }),
        svg("path", {
          class: "diffraction",
          d: `M0,-${flare} L1.4,-1.4 ${flare},0 1.4,1.4 0,${flare} -1.4,1.4 -${flare},0 -1.4,-1.4Z`,
        }),
        svg("circle", { r, class: "star-core" }),
      );
      if (chosen) {
        g.append(
          svg("circle", { r: 17, class: "reticle" }),
          svg("circle", {
            r: 22,
            class: "reticle pulse",
            "stroke-dasharray": "12 8 2 8",
          }),
        );
      }
      const anchor = o.align || "middle",
        ty = o.above ? -17 : chosen ? 35 : 23;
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
      g.append(label);
      if (!o.major && !chosen && o.num)
        g.append(svg("text", { x: 8, y: -6, class: "tiny" }, [o.num]));
      g.append(svg("circle", { class: "hit", r: 15 }));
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
          else onStar(o.id);
          stars
            .querySelector('[aria-pressed="true"]')
            ?.focus({ preventScroll: true });
        }
      });
      stars.append(g);
      if(source||guides.length){
        const fontSize=clamp(12/base,13,23);
        label.classList.add("wrapped-label");
        label.style.setProperty("--label-size",fontSize+"px");
        const toEdge=root.clientWidth/base-2*Math.abs(o.x-520)-16;
        const nearby=objects.filter(p=>p.id!==o.id&&Math.abs(p.y-o.y)<fontSize*3.5);
        const width=Math.min(source?218:240,toEdge,...nearby.map(p=>Math.abs(p.x-o.x)-10));
        wrapLabel(label,o.short,Math.max(45,width),fontSize,o.above);
      }
      if (
        source &&
        !chosen &&
        (changed || reset) &&
        !matchMedia("(prefers-reduced-motion:reduce)").matches
      ) {
        g.animate(
          [
            {
              transform: `translate(${520 + (o.x - 520) * 0.74}px,${252 + (o.y - 252) * 0.74}px)`,
              opacity: 0.1,
            },
            { transform: `translate(${o.x}px,${o.y}px)`, opacity: 1 },
          ],
          { duration: 370, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      }
    }
    if (
      source &&
      (changed || reset) &&
      !matchMedia("(prefers-reduced-motion:reduce)").matches
    ) {
      stars.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 330 });
      lines.animate([{ opacity: 0.1 }, { opacity: 1 }], { duration: 430 });
    }
  }
  const rings = [];
  for (let i = 0; i < 3; i++)
    rings.push(
      svg("ellipse", {
        cx: 510,
        cy: 260,
        rx: 240 + i * 105,
        ry: 115 + i * 56,
        transform: "rotate(-17 510 260)",
        class: i % 2 ? "graticule" : "faint-ring",
      }),
    );
  for (let i = 0; i < 65; i++) {
    const x = (i * 413 + 13) % 1079,
      y = (i * 211 + 67) % 533;
    rings.push(
      svg("circle", {
        cx: x,
        cy: y,
        r: i % 5 === 0 ? 1.1 : 0.65,
        fill: "#d5e2ee",
        opacity: i % 3 === 0 ? 0.65 : 0.35,
      }),
    );
  }
  grid.replaceChildren(...rings);
  function local(e) {
    const rect = root.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  root.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const p = local(e);
      zoom(Math.exp(-clamp(e.deltaY, -100, 100) * 0.0025), p.x, p.y);
    },
    { passive: false },
  );
  root.addEventListener("pointerdown", (e) => {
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
  let prevSize = "";
  new ResizeObserver(() => {
    const size = root.clientWidth + "x" + root.clientHeight;
    if (size !== prevSize) {
      prevSize = size;
      fit();
      onResize();
    }
  }).observe(root);
  return { render, zoom, fit };
}
