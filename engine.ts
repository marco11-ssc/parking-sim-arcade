
import * as PIXI from 'pixi.js';
import { createCar, stepCar, type Car } from './car';
import { makeLot90, type Lot } from './parking';

type Options = { width:number; height:number };

export class Game {
  app: PIXI.Application;
  stage: PIXI.Container;
  car: Car;
  lot: Lot;
  input = { throttle: 0, steer: 0 };

  worldScale = 60; // 1m = 60px

  constructor(host: HTMLElement, opts: Options){
    this.app = new PIXI.Application();
    host.appendChild(this.app.view as HTMLCanvasElement);
    this.app.renderer.resize(opts.width, opts.height);
    this.stage = this.app.stage;

    this.lot = makeLot90();
    this.car = createCar();

    // listeners for custom events from HUD sliders
    window.addEventListener('parking:steer', (e:any)=>{ this.input.steer = e.detail; });
    window.addEventListener('parking:throttle', (e:any)=>{ this.input.throttle = e.detail; });

    this.drawScene();
    this.app.ticker.add(this.update);
  }

  metersToPixels(v:number){ return v * this.worldScale; }

  drawScene(){
    // clear
    this.stage.removeChildren();

    // background
    const g = new PIXI.Graphics();
    g.rect(0, 0, this.app.renderer.width, this.app.renderer.height).fill(0x0b0b0c);
    this.stage.addChild(g);

    // center world
    const world = new PIXI.Container();
    world.x = 40;
    world.y = 40;
    this.stage.addChild(world);

    // draw lot bounds
    const lotG = new PIXI.Graphics();
    lotG.stroke({ color: 0x3b3b3b, width: 2 });
    for (const b of this.lot.bounds){
      lotG.rect(
        this.metersToPixels(b.x),
        this.metersToPixels(b.y),
        this.metersToPixels(b.w),
        this.metersToPixels(b.h)
      );
    }
    lotG.stroke({ color: 0x888888, width: 2, alignment: 0.5 });
    // stalls
    for (const s of this.lot.stalls){
      const x = this.metersToPixels(s.x - s.w/2);
      const y = this.metersToPixels(s.y - s.h/2);
      const w = this.metersToPixels(s.w);
      const h = this.metersToPixels(s.h);
      lotG.rect(x, y, w, h);
    }
    world.addChild(lotG);

    // car
    const carG = new PIXI.Graphics();
    carG.roundRect(0, 0, this.metersToPixels(this.car.w), this.metersToPixels(this.car.h), 8).fill(0x0ea5e9);
    carG.pivot.set(this.metersToPixels(this.car.w/2), this.metersToPixels(this.car.h/2));
    world.addChild(carG);

    // store refs
    (this as any)._world = world;
    (this as any)._carG = carG;
  }

  update = (delta:number)=>{
    const dt = delta / 60; // ~60fps
    stepCar(this.car, dt, { throttle: this.input.throttle, brake: false, steer: this.input.steer });

    const world: PIXI.Container = (this as any)._world;
    const carG: PIXI.Graphics = (this as any)._carG;

    // place car
    carG.x = this.metersToPixels(this.car.x);
    carG.y = this.metersToPixels(this.car.y);
    carG.rotation = this.car.angle;
  };

  destroy(){
    this.app.destroy(true, { children: true, texture: true, baseTexture: true });
  }
}
