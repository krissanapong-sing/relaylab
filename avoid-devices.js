const clearance=6;
const inside=(p,r)=>p.x>r.left&&p.x<r.right&&p.y>r.top&&p.y<r.bottom;
function clear(a,b,boxes,except){
 return !boxes.some(r=>r!==except&&(a.x===b.x?
  a.x>r.left&&a.x<r.right&&Math.max(a.y,b.y)>r.top&&Math.min(a.y,b.y)<r.bottom:
  a.y>r.top&&a.y<r.bottom&&Math.max(a.x,b.x)>r.left&&Math.min(a.x,b.x)<r.right));
}
function lead(p,grid){
 if(!p.body)return p;
 const {dx,dy,body}=p;
 const edge=dx>0?body.right-p.x:dx<0?p.x-body.left:dy>0?body.bottom-p.y:p.y-body.top;
 const length=Math.max(grid,edge+clearance);
 return {x:p.x+dx*length,y:p.y+dy*length,dx,dy};
}
const forward=(p,q)=>!p.dx&&!p.dy||(q.x-p.x)*(p.dx||0)+(q.y-p.y)*(p.dy||0)>=0;
function orthogonal(a,b,boxes){
 if(a.x===b.x&&a.y===b.y)return [a];
 const valid=(p,q)=>clear(p,q,boxes)&&(!(p===a)||forward(a,q))&&(!(q===b)||forward(b,p));
 function candidate(points){
  const path=points.filter((p,i)=>!i||p.x!==points[i-1].x||p.y!==points[i-1].y);
  path[path.length-1]=b;
  return path.every((p,i)=>!i||valid(path[i-1],p))?path:null;
 }
 if((a.x===b.x||a.y===b.y)&&valid(a,b))return [a,b];
 for(const bend of [{x:a.x,y:b.y},{x:b.x,y:a.y}]){
  const path=candidate([a,bend,b]);if(path)return path;
 }
 const axes=(values)=>[...new Set(values)].sort((u,v)=>u-v);
 const xs=axes([a.x,b.x,...boxes.flatMap(r=>[r.left-clearance,r.right+clearance])]);
 const ys=axes([a.y,b.y,...boxes.flatMap(r=>[r.top-clearance,r.bottom+clearance])]);
 const lanes=(axis,start,end)=>axis.slice().sort((u,v)=>Math.abs(u-start)+Math.abs(u-end)-Math.abs(v-start)-Math.abs(v-end));
 for(const x of lanes(xs,a.x,b.x)){
  const path=candidate([a,{x,y:a.y},{x,y:b.y},b]);if(path)return path;
 }
 for(const y of lanes(ys,a.y,b.y)){
  const path=candidate([a,{x:a.x,y},{x:b.x,y},b]);if(path)return path;
 }
 // Search intersections of obstacle-edge lanes only when a simple detour failed.
 const start=ys.indexOf(a.y)*xs.length+xs.indexOf(a.x),end=ys.indexOf(b.y)*xs.length+xs.indexOf(b.x);
 const queue=[start],parent=new Map([[start,null]]);
 const at=id=>id===start?a:id===end?b:{x:xs[id%xs.length],y:ys[Math.floor(id/xs.length)]};
 for(let i=0;i<queue.length;i++){
  const id=queue[i],x=id%xs.length,y=Math.floor(id/xs.length);
  for(const [nx,ny] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){
   if(nx<0||nx>=xs.length||ny<0||ny>=ys.length)continue;
   const next=ny*xs.length+nx;
   if(parent.has(next)||!valid(at(id),at(next)))continue;
   parent.set(next,id);
   if(next===end){
    const path=[];for(let n=end;n!==null;n=parent.get(n))path.push(at(n));
    return path.reverse();
   }
   queue.push(next);
  }
 }
 return null;
}
export function avoidDevices(a,b,waypoints,grid){
 const boxes=a.boxes||b.boxes,start=lead(a,grid),end=lead(b,grid);
 const aligned=a.x===b.x||a.y===b.y;
 const faces=(p,q)=>!p.body||(q.x-p.x)*p.dx+(q.y-p.y)*p.dy===Math.abs(q.x-p.x)+Math.abs(q.y-p.y);
 if(!waypoints.length&&aligned&&faces(a,b)&&faces(b,a)&&clear(a,b,boxes.filter(r=>r!==a.body&&r!==b.body)))return [a,b];
 if(!clear(a,start,boxes,a.body)||!clear(b,end,boxes,b.body))return [];
 const points=[start,...waypoints.filter(p=>!boxes.some(r=>inside(p,r))),end];
 const out=[a];
 for(let i=1;i<points.length;i++){
  const path=orthogonal(points[i-1],points[i],boxes);
  if(!path)return [];
  out.push(...path);
 }
 out.push(b);return out;
}
