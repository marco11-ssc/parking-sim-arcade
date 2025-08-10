
export type Lot = { stalls:{x:number,y:number,w:number,h:number,angle:number}[], bounds:{x:number,y:number,w:number,h:number}[] };

export function makeLot90(opts = { cols: 8, rows: 2, stallW:2.6, stallH:5.5, aisle:6 }) : Lot {
  const { cols, rows, stallW, stallH, aisle } = opts;
  const stalls: Lot['stalls'] = [];
  const bounds: Lot['bounds'] = [{ x:0, y:0, w:(cols*stallW)+aisle+cols*stallW, h: (rows*stallH)*2 + aisle }];
  // bottom row
  for (let c=0;c<cols;c++) for (let r=0;r<rows;r++) {
    stalls.push({ x: c*stallW + stallW/2, y: r*stallH + stallH/2, w: stallW, h: stallH, angle: Math.PI/2 });
  }
  // top row (mirror)
  const xOffset = cols*stallW + aisle;
  for (let c=0;c<cols;c++) for (let r=0;r<rows;r++) {
    stalls.push({ x: xOffset + c*stallW + stallW/2, y: r*stallH + stallH/2, w: stallW, h: stallH, angle: -Math.PI/2 });
  }
  return { stalls, bounds };
}
