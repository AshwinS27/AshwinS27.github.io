// Hero: a drive through a point cloud. Far points are raw depth; as they get
// closer they are "recognized" and take the color of their class.
(function () {
  var canvas = document.getElementById("cloud");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var LENGTH = 64, EYE = 1.8, SPEED = 1.3;
  var COLORS = { ground: "#3f6ea8", road: "#8fa6c4", lane: "#ffcb05", tree: "#4fc3a1", trunk: "#d08c60", building: "#a99bf0" };
  var RAW = "#6d86aa";
  var points = [];

  // Seeded, so the scene is the same on every visit.
  var seed = 27;
  function rand() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function between(a, b) { return a + rand() * (b - a); }
  function add(x, y, z, kind) {
    points.push({ x: x, y: y, z: ((z % LENGTH) + LENGTH) % LENGTH, color: COLORS[kind], seen: 24 + rand() * 9 });
  }
  function hill(x, z) {
    var away = Math.max(0, Math.abs(x) - 5);
    return away * 0.05 * (1 + Math.sin(z * Math.PI * 4 / LENGTH + x * 0.2));
  }

  var i, j, x, z, side;
  for (i = 0; i < 5500; i++) {
    x = between(-34, 34); z = between(0, LENGTH);
    add(x, hill(x, z), z, Math.abs(x) < 3.4 ? "road" : "ground");
  }
  for (i = 0; i < 2200; i++) add(between(-3.4, 3.4), 0, between(0, LENGTH), "road");
  for (i = 0; i < 16; i++) for (j = 0; j < 26; j++) add(between(-0.09, 0.09), 0.01, i * 4 + between(0, 2), "lane");
  for (i = 0; i < 26; i++) {
    side = i % 2 ? 1 : -1;
    var tx = side * between(6.5, 15), tz = i * LENGTH / 26, base = hill(tx, tz), r = between(1.2, 1.9), top = base + between(3.2, 4.4);
    for (j = 0; j < 22; j++) add(tx + between(-0.12, 0.12), between(base, top - r * 0.6), tz + between(-0.12, 0.12), "trunk");
    for (j = 0; j < 210; j++) {
      var u = between(-1, 1), a = between(0, Math.PI * 2), s = Math.sqrt(1 - u * u), rr = r * between(0.82, 1.08);
      add(tx + rr * s * Math.cos(a), top + rr * u, tz + rr * s * Math.sin(a), "tree");
    }
  }
  for (i = 0; i < 6; i++) {
    side = i % 2 ? 1 : -1;
    var near = side * between(17, 20), far = near + side * 9, z0 = i * LENGTH / 6, h = between(5, 9);
    for (j = 0; j < 260; j++) {
      if (j % 2) add(near, Math.round(between(0, h) * 2) / 2, z0 + between(0, 8), "building");
      else add(between(near, far), Math.round(between(0, h) * 2) / 2, z0, "building");
    }
  }

  var width, height, ratio;
  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
  }
  var travelled = 0, sway = 0, target = 0;
  function draw() {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    var f = height * 0.9, cx = width / 2, horizon = height * 0.72;
    for (var n = 0; n < points.length; n++) {
      var p = points[n];
      var depth = (p.z - travelled) % LENGTH;
      if (depth < 0) depth += LENGTH;
      if (depth < 1.8) continue;
      var sx = cx + f * (p.x - sway) / depth;
      if (sx < -4 || sx > width + 4) continue;
      var sy = horizon - f * (p.y - EYE) / depth;
      if (sy < -4 || sy > height + 4) continue;
      var size = Math.max(1, Math.min(4, f * 0.05 / depth));
      ctx.globalAlpha = Math.min(1, (LENGTH - depth) / 22) * 0.9;
      ctx.fillStyle = depth < p.seen ? p.color : RAW;
      ctx.fillRect(sx, sy, size, size);
    }
    ctx.globalAlpha = 1;
  }

  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var visible = true, frame = 0, last = 0;
  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    travelled = (travelled + SPEED * dt) % LENGTH;
    sway += (target - sway) * Math.min(1, dt * 2);
    draw();
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (visible && !still.matches) { last = performance.now(); frame = requestAnimationFrame(tick); }
    else draw();
  }
  canvas.parentElement.addEventListener("pointermove", function (e) {
    if (e.pointerType === "mouse") target = (e.clientX / window.innerWidth - 0.5) * 2.4;
  });
  new ResizeObserver(function () { resize(); draw(); }).observe(canvas);
  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; update(); }).observe(canvas);
  still.addEventListener("change", update);
  resize(); draw(); update();
})();
