import {wireRoute,routePath} from './wire-routing.js?v=wire-grid-20261028';
// A bridge changes only the drawing; electrical endpoints and editable routes stay intact.
export function crossingPlan(wires,ports,scale=1){
 const routes=new Map(wires.map(w=>[w.id,wireRoute(w,ports)])),horizontal=[],vertical=[],bridges=new Map(wires.map(w=>[w.id,[]]));
 for(const [id,route] of routes)for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1],s={id,i,a,b};if(a.y===b.y&&a.x!==b.x)horizontal.push(s);else if(a.x===b.x&&a.y!==b.y)vertical.push(s);}
 for(const h of horizontal){const xs=new Set();for(const v of vertical){if(h.id===v.id)continue;const x=v.a.x,y=h.a.y;if(x>Math.min(h.a.x,h.b.x)&&x<Math.max(h.a.x,h.b.x)&&y>=Math.min(v.a.y,v.b.y)&&y<=Math.max(v.a.y,v.b.y))xs.add(x);}
 const sorted=[...xs].sort((a,b)=>a-b);sorted.forEach((x,i)=>{const r=Math.min(7/scale,(x-Math.min(h.a.x,h.b.x))*.8,(Math.max(h.a.x,h.b.x)-x)*.8,i?(x-sorted[i-1])*.4:Infinity,i<sorted.length-1?(sorted[i+1]-x)*.4:Infinity);if(r>0.01)bridges.get(h.id).push({segment:h.i,x,y:h.a.y,r});});}
 const paths=new Map();for(const [id,route] of routes){if(!route.length){paths.set(id,'');continue;}let path=`M${route[0].x} ${route[0].y}`;for(let i=0;i<route.length-1;i++){const a=route[i],b=route[i+1],sign=Math.sign(b.x-a.x);for(const p of bridges.get(id).filter(p=>p.segment===i).sort((p,q)=>sign*(p.x-q.x))){path+=`L${p.x-sign*p.r} ${p.y}A${p.r} ${p.r} 0 0 ${sign>0?1:0} ${p.x+sign*p.r} ${p.y}`;}path+=`L${b.x} ${b.y}`;}paths.set(id,bridges.get(id).length?path:routePath(route));}
 return {paths,bridges};
}
export function bridgeArc({x,y,r}){return `M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}`;}
