/**
 * Draws a small spider centred on (0,0), facing +x.
 * `gait` drives the leg swing; `moving` (0..1) scales how much the legs swing.
 */
export function drawSpider(
  ctx: CanvasRenderingContext2D,
  { gait = 0, moving = 0, scale = 1, body = "#151517", line = "rgba(201,204,209,0.95)", mark = "#d71920" } = {}
) {
  ctx.save();
  ctx.scale(scale, scale);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = line;
  ctx.lineWidth = 1.4;

  const spread = [-1.0, -0.35, 0.3, 0.95];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const swing = Math.sin(gait + i * (Math.PI / 2) + (side > 0 ? Math.PI : 0)) * 0.28 * moving;
      const a = side * (Math.PI / 2) + spread[i] * side + swing;
      const ax = 3 - i * 1.2;
      const ay = side * 2.5;
      const kx = ax + Math.cos(a) * 10;
      const ky = ay + Math.sin(a) * 10;
      const bend = (i < 2 ? -0.55 : 0.55) * side;
      const fx = kx + Math.cos(a + bend) * 12;
      const fy = ky + Math.sin(a + bend) * 12;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(kx, ky - side * 1.5);
      ctx.lineTo(fx, fy);
      ctx.stroke();
    }
  }

  // abdomen + cephalothorax
  ctx.fillStyle = body;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(-7, 0, 8, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4, 0, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // hourglass mark
  ctx.fillStyle = mark;
  ctx.beginPath();
  ctx.moveTo(-10, -2.4);
  ctx.lineTo(-4, -2.4);
  ctx.lineTo(-7, 0);
  ctx.closePath();
  ctx.moveTo(-10, 2.4);
  ctx.lineTo(-4, 2.4);
  ctx.lineTo(-7, 0);
  ctx.closePath();
  ctx.fill();

  // eyes
  ctx.beginPath();
  ctx.arc(7.3, -1.5, 0.9, 0, Math.PI * 2);
  ctx.arc(7.3, 1.5, 0.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
