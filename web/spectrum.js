const zeros = [14.134725, 21.022040, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832, 52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158, 75.704691, 77.144840];
const random = index => {
  const value = Math.sin(index * 124.527 + 78.233) * 43758.5453;
  return value - Math.floor(value);
};
const stars = Array.from({ length: 225 }, (_, i) => [random(i + 1), random(i + 403), random(i + 718)]);

export function drawSpectrum(canvas, previous, next, output) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let inView = true;
  let last = -1000;
  let selected = 0;
  let sign = 1;
  const selectZero = (index, side = sign) => {
    selected = Math.min(zeros.length - 1, Math.max(0, index));
    sign = side;
    output.textContent = `ζ #${String(selected + 1).padStart(2, "0")} · ${sign > 0 ? "+" : "−"}${zeros[selected].toFixed(4)}i`;
    previous.disabled = selected === 0;
    next.disabled = selected === zeros.length - 1;
    update();
  };
  function paint(time) {
    const width = 620, height = 500, centerX = 335, centerY = 253;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, "#14171566");
    background.addColorStop(.55, "#332b2128");
    background.addColorStop(1, "#14171570");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
    const bloom = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 265);
    bloom.addColorStop(0, "#9e764c32");
    bloom.addColorStop(.5, "#9e764c19");
    bloom.addColorStop(1, "#332b2100");
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, width, height);
    for (const [x, y, brightness] of stars) {
      ctx.fillStyle = `rgba(194,199,255,${.06 + .43 * brightness ** 4})`;
      ctx.fillRect(x * width, 36 + y * 422, brightness > .96 ? 2 : 1, brightness > .96 ? 2 : 1);
    }

    const xStart = 125, xEnd = 545, yStart = 53, yEnd = 451;
    const xFor = re => xStart + (xEnd - xStart) * re;
    const yFor = im => centerY - im * 2.47;
    ctx.fillStyle = "#e5bb8010";
    ctx.fillRect(xStart, yStart, xEnd - xStart, yEnd - yStart);
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = xFor(i / 10);
      ctx.strokeStyle = i === 0 || i === 10 ? "#b7bbb054" : "#b7bbb029";
      ctx.beginPath();
      ctx.moveTo(x, yStart);
      ctx.lineTo(x, yEnd);
      ctx.stroke();
    }
    ctx.font = "11px ui-monospace, monospace";
    ctx.textAlign = "right";
    for (let im = -80; im <= 80; im += 10) {
      const y = yFor(im);
      ctx.strokeStyle = im === 0 ? "#b7bbb075" : "#b7bbb029";
      ctx.beginPath();
      ctx.moveTo(xStart, y);
      ctx.lineTo(xEnd, y);
      ctx.stroke();
      if (im % 20 === 0) {
        ctx.fillStyle = "#b7bbb0";
        ctx.fillText(String(im), xStart - 11, y + 3);
      }
    }
    ctx.fillStyle = "#d9d6cc";
    ctx.fillText("Im(s)", xStart - 13, yStart - 10);
    ctx.textAlign = "center";
    for (const re of [0, .25, .5, .75, 1]) {
      ctx.fillStyle = re === .5 ? "#e5bb80" : "#b7bbb0";
      ctx.fillText(String(re), xFor(re), 472);
    }
    ctx.textAlign = "left";
    ctx.fillStyle = "#d9d6cc";
    ctx.fillText("Re(s)", xEnd + 14, 472);

    const ray = ctx.createLinearGradient(centerX, yStart, centerX, yEnd);
    ray.addColorStop(0, "#e5bb8022");
    ray.addColorStop(.32, "#b99562");
    ray.addColorStop(.52, "#f4d3a3");
    ray.addColorStop(.79, "#b99562");
    ray.addColorStop(1, "#e5bb8022");
    ctx.save();
    ctx.shadowColor = "#b9956266";
    ctx.shadowBlur = 21;
    ctx.lineWidth = 3;
    ctx.strokeStyle = ray;
    ctx.beginPath();
    ctx.moveTo(centerX, yStart - 1);
    ctx.lineTo(centerX, yEnd + 1);
    ctx.stroke();
    ctx.restore();

    for (const side of [-1, 1]) {
      for (const [i, zero] of zeros.entries()) {
        const y = yFor(side * zero);
        const pulse = motion.matches ? .5 : .5 + .5 * Math.sin(time / 1100 - i * .54);
        const radius = 2.1 + .8 * pulse;
        const glow = ctx.createRadialGradient(centerX, y, 0, centerX, y, 15 + 4 * pulse);
        glow.addColorStop(0, "#f4d3a399");
        glow.addColorStop(.22, "#e5bb8055");
        glow.addColorStop(1, "#e5bb8000");
        ctx.fillStyle = glow;
        ctx.fillRect(centerX - 20, y - 20, 40, 40);
        ctx.fillStyle = "#f1eee4";
        ctx.beginPath();
        ctx.arc(centerX, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const targetY = yFor(sign * zeros[selected]);
    const labelY = targetY < yStart + 24 ? targetY + 15 : targetY - 15;
    ctx.strokeStyle = "#e5bb8080";
    ctx.beginPath();
    ctx.arc(centerX, targetY, 7, 0, Math.PI * 2);
    ctx.moveTo(centerX + 8, targetY);
    ctx.lineTo(centerX + 42, labelY);
    ctx.lineTo(centerX + 101, labelY);
    ctx.stroke();
    ctx.fillStyle = "#f1eee4";
    ctx.fillText(`${sign > 0 ? "+" : "−"}${zeros[selected].toFixed(4)}i`, centerX + 45, labelY - 5);
  }
  function loop(time) {
    if (time - last >= 32) { paint(time); last = time; }
    if (inView && !motion.matches) frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    paint(performance.now());
    if (inView && !motion.matches) frame = requestAnimationFrame(loop);
  }
  const observer = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(620 * dpr);
    canvas.height = Math.round(500 * dpr);
    update();
  });
  observer.observe(canvas);
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }).observe(canvas);
  motion.addEventListener("change", update);
  previous.addEventListener("click", () => selectZero(selected - 1));
  next.addEventListener("click", () => selectZero(selected + 1));
  canvas.addEventListener("click", event => {
    const bounds = canvas.getBoundingClientRect();
    const im = (253 - (event.clientY - bounds.top) / bounds.height * 500) / 2.47;
    const index = zeros.reduce((nearest, zero, i) =>
      Math.abs(zero - Math.abs(im)) < Math.abs(zeros[nearest] - Math.abs(im)) ? i : nearest, 0);
    selectZero(index, im >= 0 ? 1 : -1);
  });
  selectZero(0);
}
