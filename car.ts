
export type Car = {
  x:number; y:number; angle:number; v:number;
  w:number; h:number; steer:number; maxSteer:number; maxV:number; accel:number; drag:number;
};

export function createCar(): Car {
  return { x: 6, y: 8, angle: 0, v: 0, w: 1.8, h: 4.6, steer: 0, maxSteer: 35*Math.PI/180, maxV: 4.5, accel: 6, drag: 2.2 };
}

export function stepCar(c:Car, dt:number, input:{throttle:number, brake:boolean, steer:number}) {
  // input.throttle in [-1,1], steer in [-1,1]
  const a = input.throttle * c.accel - c.drag * Math.sign(c.v) * Math.min(Math.abs(c.v), 1);
  c.v += a * dt;
  c.v = Math.max(Math.min(c.v, c.maxV), -2.0);

  c.steer = input.steer * c.maxSteer;
  const speed = c.v;
  const beta = Math.atan(0.5 * Math.tan(c.steer)); // bicycle-lite
  c.x += speed * Math.cos(c.angle + beta) * dt;
  c.y += speed * Math.sin(c.angle + beta) * dt;
  c.angle += (speed / c.h) * Math.sin(beta) * dt;
}
