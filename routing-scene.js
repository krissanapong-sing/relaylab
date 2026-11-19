import {catalog,terminals} from './catalog.js?v=cu-frame-20261111';

const directions=[[0,-1],[1,0],[0,1],[-1,0]];
export function routingScene(components){
 const ports=new Map(),boxes=[];
 for(const c of components){
  const d=catalog[c.type],turn=((Math.round(c.rotation/90)%4)+4)%4;
  const width=d.width||Math.max(56,(d.poles||1)*28+14),height=d.height||96;
  const halfX=(turn%2?height:width)/2,halfY=(turn%2?width:height)/2;
  const body={left:c.x-halfX,right:c.x+halfX,top:c.y-halfY,bottom:c.y+halfY};
  if(c.type!=='wireJunction')boxes.push(body);
  const nodes=d.reference?.nodes.find(v=>Number(v.id)===c.variant)?.nodes||d.reference?.nodes[0]?.nodes;
  for(const p of terminals(c)){
   const [x,y]=d.terminals[p.i];
   const nearestSide=[height/2+y,width/2-x,height/2-y,width/2+x];
   const dir=nodes?.[p.i]?.direction;
   const side=dir==null?nearestSide.indexOf(Math.min(...nearestSide)):Number(dir);
   const [dx,dy]=directions[(side+turn)%4]||directions[0];
   ports.set(p.key,{...p,x:Math.round(p.x*1e6)/1e6,y:Math.round(p.y*1e6)/1e6,body:c.type==='wireJunction'?null:body,dx:c.type==='wireJunction'?0:dx,dy:c.type==='wireJunction'?0:dy,boxes});
  }
 }
 return ports;
}
