export function setupEquipment(options){
  const {read,run,stop,exportSVG}=options;
  const id=name=>document.getElementById(name);
  const dialog=id('equipmentDialog'),host=id('benchHost'),compare=id('benchCompare'),diagram=id('benchDiagram');
  let bench=null,generation=0,lastDiagramState='';
  let ownsFullscreen=false;
  const names=id('benchNames');
  let showNames=false;
  try{showNames=localStorage.getItem('relaylab.show3dNames')==='true';}catch{}
  function setNames(){
    host.classList.toggle('names-off',!showNames);
    names.setAttribute('aria-pressed',String(showNames));
    names.textContent=showNames?'ซ่อนชื่ออุปกรณ์':'แสดงชื่ออุปกรณ์';
  }
  setNames();
  names.onclick=()=>{showNames=!showNames;setNames();try{localStorage.setItem('relaylab.show3dNames',String(showNames));}catch{}};
  function updateDiagram(){
    if(!compare.open)return;
    const {rt,running,paused}=read();
    const state=JSON.stringify([rt.frames,rt.powered,rt.manual,rt.motorStates,rt.faults,running,paused]);
    if(state===lastDiagramState)return;
    lastDiagramState=state;
    diagram.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(exportSVG());
  }
  function update(){
    if(!dialog.open)return;
    const {doc,rt,running,paused}=read();
    id('equipmentRun').textContent=running?'พักจำลอง':paused?'จำลองต่อ':'เริ่มจำลอง';
    id('equipmentRun').disabled=!!rt.faults.length||!doc.components.length;
    id('equipmentStop').disabled=!running&&!paused;
    id('equipmentState').textContent=rt.faults[0]?.message||(running?'กำลังจำลอง':paused?'พักการจำลอง':'พร้อมจำลอง');
    bench?.update();updateDiagram();
  }
  compare.ontoggle=()=>{if(dialog.open)updateDiagram();};
  id('benchFit').onclick=()=>bench?.fit();
  id('benchWire').onchange=e=>bench?.trace(e.target.value);
  id('equipmentBtn').onclick=async()=>{
    const request=++generation;
    if(!document.fullscreenElement&&document.fullscreenEnabled){
      try{
        await document.documentElement.requestFullscreen();
        ownsFullscreen=true;
      }catch{} // Embedded and mobile browsers can still fill the viewport.
    }
    if(request!==generation)return;
    compare.open=false;lastDiagramState='';
    id('benchProject').textContent=read().doc.name||'';
    host.textContent='กำลังเปิดวงจร 3D…';dialog.showModal();update();
    try{
      const {createBench}=await import('./wiring-bench-76.js?v=tn79');
      if(request!==generation||!dialog.open)return;
      bench=createBench(host,options);
      const select=id('benchWire');select.replaceChildren(new Option('แสดงทุกสาย',''));
      for(const {w,description} of bench.connections)select.add(new Option(description,w.id));
      select.disabled=!bench.connections.length;
      bench.update();
    }catch(error){if(request===generation)host.textContent='เปิดฉาก 3D ไม่สำเร็จ · '+error.message;}
  };
  id('equipmentClose').onclick=()=>dialog.close();
  id('equipmentRun').onclick=()=>{bench?.release();run();};
  id('equipmentStop').onclick=()=>{bench?.release();stop();};
  dialog.onclose=()=>{
    generation++;bench?.dispose();bench=null;diagram.removeAttribute('src');
    if(ownsFullscreen&&document.fullscreenElement===document.documentElement){
      document.exitFullscreen().catch(()=>{});
    }
    ownsFullscreen=false;
  };
  return update;
}
