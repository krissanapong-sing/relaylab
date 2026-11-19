import {wireRoute,routePath} from './wire-routing.js?v=route-38';
// A bridge changes only the drawing; electrical endpoints and editable routes stay intact.
export function crossingPlan(wires,ports,scale=1){
 const routes=new Map(wires.map(w=>[w.id,wireRoute(w,ports)])),horizontal=[],vertical=[],bridges=new Map(wires.map(w=>[w.id,[]]));
 for(const [id,route] of routes)for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1],s={id,i,a,b};if(a.y===b.y&&a.x!==b.x)horizontal.push(s);else if(a.x===b.x&&a.y!==b.y)vertical.push(s);}
 // Trace electrical nets independently of their screen coordinates. Shared wire trunks
 // can split at a bend far from the terminal where the two wires were attached.
 const parents=new Map(),net=id=>{let p=id;while(parents.has(p)&&parents.get(p)!==p)p=parents.get(p);return p;};
 for(const w of wires){const a=net(w.from),b=net(w.to);if(a!==b)parents.set(a,b);}
 const nets=new Map(wires.map(w=>[w.id,net(w.from)])),dots=new Map();
 const arms=new Map();
 for(const segment of [...horizontal,...vertical]){
  for(const [a,b] of [[segment.a,segment.b],[segment.b,segment.a]]){
   const key=nets.get(segment.id)+'|'+a.x+','+a.y,entry=arms.get(key)||new Set();
   entry.add(Math.sign(b.x-a.x)+','+Math.sign(b.y-a.y));arms.set(key,entry);if(entry.size>=3)dots.set(a.x+','+a.y,{x:a.x,y:a.y});
  }
 }
 for(const h of horizontal){const xs=new Set();for(const v of vertical){
  if(h.id===v.id)continue;const x=v.a.x,y=h.a.y,l=Math.min(h.a.x,h.b.x),r=Math.max(h.a.x,h.b.x),t=Math.min(v.a.y,v.b.y),b=Math.max(v.a.y,v.b.y);
  if(x<l||x>r||y<t||y>b)continue;
  if(nets.get(h.id)===nets.get(v.id)){if((x>l&&x<r)||(y>t&&y<b))dots.set(x+','+y,{x,y});}
  else if(x>l&&x<r)xs.add(x);
 }
 const sorted=[...xs].sort((a,b)=>a-b);sorted.forEach((x,i)=>{const r=Math.min(7/scale,(x-Math.min(h.a.x,h.b.x))*.8,(Math.max(h.a.x,h.b.x)-x)*.8,i?(x-sorted[i-1])*.4:Infinity,i<sorted.length-1?(sorted[i+1]-x)*.4:Infinity);if(r>0.01)bridges.get(h.id).push({segment:h.i,x,y:h.a.y,r});});}
 const paths=new Map();for(const [id,route] of routes){if(!route.length){paths.set(id,'');continue;}let path=`M${route[0].x} ${route[0].y}`;for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1],sign=Math.sign(b.x-a.x);for(const p of bridges.get(id).filter(p=>p.segment===i).sort((p,q)=>sign*(p.x-q.x))){path+=`L${p.x-sign*p.r} ${p.y}A${p.r} ${p.r} 0 0 ${sign>0?1:0} ${p.x+sign*p.r} ${p.y}`;}path+=`L${b.x} ${b.y}`;}paths.set(id,bridges.get(id).length?path:routePath(route));}
 return {paths,bridges,dots:[...dots.values()]};
}
export function bridgeArc({x,y,r}){return `M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}`;}
