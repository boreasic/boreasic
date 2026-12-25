(() => {
  const canvas = document.querySelector(".hero-scene");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const turn = Math.PI * 2;
  let width = 0;
  let height = 0;
  let spacing = 0;
  let extent = 0;
  let frame = 0;
  let visible = false;

  function point(angle, offset) {
    const radius = 23 + angle * spacing / turn;
    const theta = angle + offset;
    return [width * .5 + radius * Math.cos(theta), height * .54 + radius * Math.sin(theta)];
  }

  function draw(time) {
    const dark = root.dataset.theme === "dark";
    const lineColor = dark ? "#eae8f0" : "#12131a";
    const rotation = (reducedMotion.matches ? 0 : time * .000035) % turn;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = lineColor;

    for (let arm = 0; arm < 2; arm++) {
      const offset = rotation + arm * Math.PI;
      ctx.globalAlpha = dark ? .12 : .19;
      ctx.lineWidth = .75;
      ctx.beginPath();
      for (let angle = 0; angle <= extent; angle += .035) {
        const [x, y] = point(angle, offset);
        if (angle === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.globalAlpha = dark ? .14 : .18;
      ctx.lineWidth = .65;
      ctx.beginPath();
      for (let angle = .4; angle < extent; angle += .36) {
        const [x, y] = point(angle, offset);
        const length = angle < turn * 2 ? 3 : 5;
        const dx = Math.cos(angle + offset) * length;
        const dy = Math.sin(angle + offset) * length;
        ctx.moveTo(x - dx, y - dy);
        ctx.lineTo(x + dx, y + dy);
      }
      ctx.stroke();

      for (let arc = 1; arc < extent; arc += turn * .76) {
        ctx.lineWidth = arc > turn ? 2.8 : 1.5;
        const colors = ["#9a2cde", "#315bff", "#6db92a"];
        ctx.strokeStyle = dark ? colors[Math.round(arc) % colors.length] : lineColor;
        for (let segment = 0; segment < 18; segment++) {
          const start = arc + segment * .065;
          const [x1, y1] = point(start, offset);
          const [x2, y2] = point(start + .067, offset);
          ctx.globalAlpha = Math.sin(segment / 17 * Math.PI) * (dark ? .55 : .47);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = lineColor;
    }

    ctx.fillStyle = dark ? "#8babce" : "#5c84a1";
    for (let index = 0; index < 36; index++) {
      const side = index % 2;
      const x = side ? width - (index * 47 % 76) : index * 29 % 70;
      const y = height * ((index * 63 % 203) / 203);
      ctx.globalAlpha = .12 + (index % 4) * .10;
      ctx.beginPath();
      ctx.arc(x, y, 1 + (index % 3) * .45, 0, turn);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  function animate(time) {
    draw(time);
    frame = requestAnimationFrame(animate);
  }

  function updateAnimation() {
    cancelAnimationFrame(frame);
    draw(performance.now());
    if (visible && !reducedMotion.matches) frame = requestAnimationFrame(animate);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    spacing = Math.max(116, Math.min(182, Math.max(width, height) * .12));
    extent = (Math.hypot(width, height) / 2 + 72) * turn / spacing;
    draw(performance.now());
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  }).observe(canvas);
  new MutationObserver(() => draw(performance.now())).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  reducedMotion.addEventListener("change", updateAnimation);
})();
