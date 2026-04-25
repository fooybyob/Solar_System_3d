export default class Planet {
  constructor(radius, distance, angle, ctx) {
    this.radius = radius;
    this.angle = angle;
    this.distance = distance;
    this.ctx = ctx;
    this.planets = [];
  }

  show() {
    let x = Math.sin(this.angle) * this.distance;
    let y = Math.cos(this.angle) * this.distance;

    // draw orbit ring
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, this.distance, this.distance, 0, 0, Math.PI * 2);
    this.ctx.strokeStyle = "rgba(255,255,255,0.1)";
    this.ctx.stroke();

    // draw planet at its position
    this.ctx.save();
    this.ctx.translate(x, y);
    this.ctx.beginPath();
    this.ctx.ellipse(0, 0, this.radius, this.radius, 0, 0, Math.PI * 2);
    this.ctx.fillStyle = "yellow";
    this.ctx.fill();

    // draw moons relative to planet
    for (let i = 0; i < this.planets.length; i++) {
      this.planets[i].show();
    }

    this.ctx.restore();

    this.angle += 0.01; // orbit speed
  }

  spawnMoons(total) {
    for (let i = 0; i < total; i++) {
      let r = this.radius * 0.3;
      let d = this.radius + Math.random() * 80 + 40;
      this.planets.push(
        new Planet(r, d, Math.random() * Math.PI * 2, this.ctx)
      );
    }
  }
}
