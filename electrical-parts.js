// Dimensions are in bench units. Terminal indices and positions belong to the catalog.
export function buildElectricalPart(c,d,g,{box,cyl},p){
  const type=c.type.replace(/^sim_/,'');
  const ivory=0xd6d9d3, ink=0x303a40, steel=0xa9b5bc, red=0xb93731, brass=0xb89b60;
  const body=(w,h,depth,color=ivory)=>box(g,0,h/2,0,w,h,depth,color);
  const columns=[...new Set(d.terminals.map(([x])=>x/38))].sort((a,b)=>a-b);
  if(/^fuse/i.test(type)){
    for(const x of columns){
      box(g,x,.16,0,.56,.32,1.62,ivory);
      cyl(g,x,.43,0,.16,1.03,ivory).rotation.x=Math.PI/2;
      for(const z of [-.49,.49])cyl(g,x,.43,z,.18,.22,brass).rotation.x=Math.PI/2;
    }
    if(/switch/i.test(type))p.handle=box(g,0,.69,0,columns.at(-1)-columns[0]+.42,.13,.22,ink);
    return .97;
  }
  if(/^(rm17|phaseFailure|overload)/i.test(type)){
    body(1.47,.83,1.47,ink);box(g,0,.87,0,1.34,.1,1.32,ivory);
    if(/overload/i.test(type)){
      cyl(g,-.28,1,0,.24,.16,ink);cyl(g,.34,1,-.22,.13,.17,red);
      cyl(g,.34,1,.21,.13,.17,0x3b799b);
    }else{
      for(const x of [-.39,-.17])cyl(g,x,.95,-.35,.067,.07,0x55963b);
      for(const z of [-.05,.15,.35])box(g,.06,.938,z,.76,.018,.035,ink);
    }
    return 1.22;
  }
  if(type==='fluke101'||type==='energyMeter'){
    const handheld=type==='fluke101';
    body(1.35,.38,1.98,handheld?0xf4b921:ivory);
    box(g,0,.40,0,1.14,.08,1.71,handheld?ink:steel);
    box(g,0,.454,-.48,.92,.05,.47,0xa6b8a2);
    if(handheld){cyl(g,0,.52,.16,.32,.16,ink);box(g,0,.61,.16,.09,.04,.44,steel);}
    return .83;
  }
  if(type==='e3z'){
    for(const x of [-.58,.58]){
      box(g,x,.47,0,.40,.88,.55,ink);
      cyl(g,x-Math.sign(x)*.214,.63,0,.13,.05,red,true);
      cyl(g,x,.96,0,.055,.045,0xc7a744);
    }
    return 1.2;
  }
  if(type==='fluorescentTube'||type==='ledLampAC'||type==='emergencyLamp'){
    if(type==='fluorescentTube'){
      body(3.68,.19,.64);
      for(const x of [-1.72,1.72])box(g,x,.35,0,.19,.44,.44,steel);
      p.lens=cyl(g,0,.41,0,.14,3.35,ivory,true);
    }else if(type==='ledLampAC'){
      cyl(g,0,.21,0,.69,.36,ivory);p.lens=cyl(g,0,.42,0,.64,.11,ivory);
    }else{
      body(1.49,.47,.82);p.lenses=[-.48,.48].map(x=>cyl(g,x,.58,0,.27,.28,ivory));
    }
    return .94;
  }
  if(type==='socketOutlet'){
    body(1.36,.23,1.45);
    for(const x of [-.25,.25])box(g,x,.242,-.15,.095,.025,.34,ink);
    cyl(g,0,.248,.32,.106,.025,ink);return .56;
  }
  if(type==='earthBar'||type==='neutralBar'||d.shape==='terminalBlock'){
    const block=d.shape==='terminalBlock',z=d.terminals[0][1]/38;
    for(const x of columns){
      if(block)box(g,x,.16,0,.95,.20,2.38,ivory);
      box(g,x,.16,block?0:z,block?.34:1.06,.11,block?2.15:.33,brass);
    }
    return .52;
  }
  if(type==='boosterStation'){
    body(1.84,.61,1.38,ink);box(g,0,.64,0,1.72,.08,1.24,ivory);
    box(g,0,.70,-.23,1.09,.06,.42,0x839d9a);
    for(const x of [-.38,.38])cyl(g,x,.73,.28,.12,.09,0x417b59);
    return 1;
  }
  if(/breaker|isolator/i.test(type)){
    for(const x of columns){
      box(g,x,.48,0,.90,.96,1.52,ivory);
      box(g,x,1.0,0,.61,.09,.63,ink);
    }
    p.handle=box(g,(columns[0]+columns.at(-1))/2,1.12,0,columns.at(-1)-columns[0]+.56,.19,.28,ink);
    p.breaker=true;return 1.48;
  }
  if(/^junction|^arrow/i.test(type)){
    body(.52,.22,.52,brass);return .58;
  }
  if(/^emergency|^estop$/i.test(type)){
    body(1.28,.39,1.27,0xe4b332);cyl(g,0,.52,0,.22,.24,ink);
    cyl(g,0,.72,0,.48,.23,red);return 1.03;
  }
  if(/^roller|^limit/i.test(type)){
    body(.82,.46,.97,0x51778a);
    box(g,.38,.57,0,.86,.12,.12,steel);
    cyl(g,.78,.65,0,.18,.15,ink);return .96;
  }
  if(/buzzer|siren|^ring$/i.test(type)){
    cyl(g,0,.30,0,.53,.57,ink);
    cyl(g,0,.61,0,.58,.09,type==='ring'?steel:red);
    for(let i=-2;i<=2;i++)box(g,0,.668,i*.13,.59,.022,.05,ink);
    return .89;
  }
  if(/diode/i.test(type)){
    cyl(g,0,.24,0,.035,1.98,steel).rotation.x=Math.PI/2;
    cyl(g,0,.24,0,.17,.89,ink).rotation.x=Math.PI/2;
    cyl(g,0,.24,.29,.175,.09,steel).rotation.x=Math.PI/2;return .63;
  }
  if(type==='magneticBallast'||type==='glowStarter'){
    if(type==='glowStarter'){cyl(g,0,.38,0,.31,.74,ivory);}
    else{body(1.47,.48,.61,steel);box(g,0,.51,0,.79,.11,.62,ivory);}
    return .96;
  }
  return 0;
}
