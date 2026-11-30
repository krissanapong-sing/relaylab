

export function setupEquipment({read,catalog,interactive,coilTypes,kind,manual,run,stop}) {
  const id=name=>document.getElementById(name);
  const dialog=id('equipmentDialog'), rack=id('equipmentRack'), motors=id('equipmentMotors'), angle=id('equipmentAngle');
  const rows=[], held=new Set();
  const scene=id('stationScene'), pins=id('stationPins'), drive=id('stationDrive'), picker=id('stationMotor');
  let photo=true,bench=null,opening=0;
  async function openBench(){
    const request=++opening;
    const host=id('benchHost');host.textContent='กำลังเปิดโต๊ะทดลอง 3D…';
    try{
      const {createBench}=await import('./circuit-bench.js');
      if(request!==opening||!dialog.open||photo)return;
      bench=createBench(host,{read,catalog,kind,interactive,coilTypes,manual});
      bench.update();
    }catch(error){if(request===opening)host.textContent='เปิดฉาก 3D ไม่สำเร็จ · '+error.message;}
  }
  id('benchFit').onclick=()=>bench?.fit();
  function chooseView(usePhoto){
    releaseAll();bench?.release();photo=usePhoto;
    id('benchArea').hidden=photo;dialog.classList.toggle('bench-view',!photo);
    if(photo){opening++;bench?.dispose();bench=null;}else if(!bench)openBench();
    dialog.classList.toggle('station-view',photo);
    scene.hidden=!photo;
    id('stationPicker').hidden=!photo||picker.options.length<2;
    id('photoView').setAttribute('aria-pressed',String(photo));
    id('modelView').setAttribute('aria-pressed',String(!photo));
    rows.forEach(row=>{
      if(row.anchor){
        if(photo)pins.append(row.card);
        else row.anchor.after(row.card);
      }
    });
    update();
  }
  id('photoView').onclick=()=>chooseView(true);
  id('modelView').onclick=()=>chooseView(false);
  picker.onchange=update;
  const node=(tag,parent,text)=>{const el=document.createElement(tag);parent.append(el);if(text)el.textContent=text;return el;};
  function release(c){if(held.delete(c))manual(c,false);}
  function releaseAll(){for(const c of [...held])release(c);}
  function mount(c) {
    const d=catalog[c.type], k=kind(c), ref=d.reference?.info.type;
    const motor=['motor','motor3','motorSCL4','motorStar','motorTwoSpeeds','motorDahlander'].includes(k)||d.group==='Motors';
    const momentary=ref==='button'||['buttonNO','buttonNC','buttonMixed','buttonChangeover','buttonCrossover'].includes(c.type);
    const control=interactive.has(c.type)&&!['consumerUnit6','twoGangSwitch','dimmerSwitch'].includes(c.type);
    const lamp=['lamp','blinkLamp','ledLampAC','emergencyLamp','fluorescentTube','incandescentLamp'].includes(k);
    if(!motor&&!control&&!lamp&&!coilTypes.has(c.type))return;
    const card=node('div',motor?motors:rack);
    card.className=motor?'equipment-motor':'equipment-device';
    const label=c.tag||d.name;
    let visual;
    if(motor){visual=node('canvas',card);visual.setAttribute('aria-label',d.name);}
    else {
      visual=node(control?'button':'i',card);
      visual.className='device-face '+(control?(momentary?'push':'selector'):lamp?'pilot':'relay');
      if(momentary&&/nc|stop/i.test(c.type+' '+label))visual.classList.add('red');
      if(control){
        visual.setAttribute('aria-label',label+' · '+d.name);
        if(momentary){
          const press=()=>{if(!held.has(c)&&!visual.disabled){held.add(c);manual(c,true);}};
          visual.onpointerdown=e=>{if(e.button===0){visual.setPointerCapture(e.pointerId);press();}};
          visual.onpointerup=visual.onpointercancel=visual.onlostpointercapture=visual.onblur=()=>release(c);
          visual.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();press();}};
          visual.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release(c);}};
          visual.onclick=e=>{if(!e.detail&&!held.has(c)&&e.pointerType===''){press();release(c);}};
        }else visual.onclick=()=>{
          const value=read().rt.manual[c.id]??c.initial??0;
          const positions=d.positions||d.reference?.info.positions?.split(',').length;
          manual(c,positions?(Number(value)+1)%positions:!value);
        };
      }
    }
    node('strong',card,label).title=d.name;
    const status=node('small',card);
    rows.push({card,c,visual,status,motor,control,lamp,k,spin:0,last:0});
  }
  function update(){
    if(!dialog.open)return;
    if(!photo)bench?.update();
    const {doc,rt,running,paused}=read(),fault=rt.faults.length>0;
    id('equipmentRun').textContent=running?'พักจำลอง':paused?'จำลองต่อ':'เริ่มจำลอง';
    id('equipmentRun').disabled=fault||!doc.components.length;
    id('equipmentStop').disabled=!running&&!paused;
    id('equipmentState').textContent=fault?rt.faults[0].message:running?'กำลังจำลอง':paused?'พักการจำลอง':'พร้อมจำลอง';
    const yaw=Number(angle.value)*Math.PI/180;
    rack.style.setProperty('--turn',(-Number(angle.value)*.35)+'deg');
    for(const row of rows){
      const {c,visual,status,motor,control,lamp,k}=row;
      const on=!!rt.powered[c.id], frame=rt.frames[c.id]||0;
      if(motor){
        const delta=Math.max(0,rt.time-row.last);
        if(on&&!fault)row.spin+=(frame===2||frame===4?-1:1)*delta*5;
        if(!running&&!paused)row.spin=0;

        row.last=rt.time;
        status.textContent=rt.motorStates[c.id]||(on?'กำลังหมุน':'หยุด');
        if(photo&&picker.value===c.id){
          drive.querySelector('span').textContent=(c.tag||catalog[c.type].name)+' · '+status.textContent;
          drive.querySelector('i').style.transform='rotate('+(-row.spin)+'rad)';
          drive.classList.toggle('active',on&&!fault);
          scene.style.setProperty('--shaft-travel',(row.spin*3%12)+'px');
          scene.classList.toggle('shaft-on',on&&!fault);
        }
      }else{
        const value=rt.manual[c.id]??c.initial??0;
        const active=control?!!value:on&&(k!=='blinkLamp'||Math.floor(rt.time*2)%2===0);
        visual.classList.toggle('lit',active);
        if(control){visual.disabled=!running||fault;visual.setAttribute('aria-pressed',String(!!value));}
        status.textContent=control?(catalog[c.type].name+' · '+(Number(value)>1?value:active?'ทำงาน':'ปกติ')):lamp?(active?'ติด':'ดับ'):(on?'คอยล์ทำงาน':'คอยล์หยุด');
      }
    }
  }
  id('equipmentBtn').onclick=()=>{
    rack.replaceChildren();motors.replaceChildren();pins.replaceChildren();picker.replaceChildren();rows.length=0;
    read().doc.components.forEach(mount);
    if(!rack.children.length)node('p',rack,'ไม่มีปุ่มหรือไฟแสดงสถานะที่รองรับในวงจรนี้');
    if(!motors.children.length)node('p',motors,'ไม่มีมอเตอร์ในมุมมองนี้');
    const controls=rows.filter(row=>row.control);
    controls.slice(0,2).forEach((row,index)=>{
      row.anchor=document.createComment('panel control');row.card.before(row.anchor);
      row.card.style.setProperty('--pin-y',index?'34%':'22%');
    });
    rows.filter(row=>row.motor).forEach(({c})=>picker.add(new Option(c.tag||catalog[c.type].name,c.id)));
    scene.classList.remove('shaft-on');
    drive.hidden=false;
    drive.classList.remove('active');
    drive.querySelector('i').hidden=!picker.options.length;
    drive.querySelector('span').textContent=picker.options.length?'':'ไม่มีมอเตอร์ในวงจร';
    dialog.showModal();chooseView(false);
  };
  angle.oninput=update;
  id('equipmentClose').onclick=()=>dialog.close();
  id('equipmentRun').onclick=()=>{releaseAll();run();};
  id('equipmentStop').onclick=()=>{releaseAll();stop();};
  dialog.onclose=()=>{opening++;releaseAll();bench?.dispose();bench=null;};window.addEventListener('blur',releaseAll);
  return update;
}
