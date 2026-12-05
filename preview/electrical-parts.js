// Dimensions are in bench units. Terminal indices and positions belong to the catalog.
export function buildElectricalPart(c,d,g,{box,cyl,group,ring},p){
  const type=c.type.replace(/^sim_/,'');
  const ivory=0xd6d9d3, ink=0x303a40, steel=0xa9b5bc, red=0xb93731, brass=0xb89b60;
  const body=(w,h,depth,color=ivory)=>box(g,0,h/2,0,w,h,depth,color);
  const columns=[...new Set(d.terminals.map(([x])=>x/38))].sort((a,b)=>a-b);
  // Panel meters, control transformer and building-automation parts.
  const pivot=(x,y,z)=>{const q=group();q.position.set(x,y,z);g.add(q);return q;};
  if(type==='controlTransformer'){
    box(g,0,.05,0,2.1,.1,2.4,steel);
    box(g,0,.62,0,1.55,1.05,.95,0x55606a);
    for(const z of [-.42,.42])box(g,0,.62,z,1.05,.78,.42,0xc27a3a);
    for(const z of [-1.5,1.5])box(g,0,.2,z,1.9,.32,.42,ivory);
    return 1.25;
  }
  if(type==='panelVoltmeter'||type==='panelAmmeter'){
    box(g,0,.13,.15,1.62,.26,1.62,0x1d2327);
    box(g,0,.28,.15,1.36,.04,1.36,0xf6f5ef);
    box(g,0,.12,-1.05,1.3,.24,.4,ivory);
    const needle=pivot(0,.32,.65);
    box(needle,0,0,-.42,.04,.02,.84,red);
    cyl(g,0,.32,.65,.06,.04,ink);
    p.needle=needle;
    p.needleAngle=type==='panelVoltmeter'?(f)=>.75-1.5*Math.min(1,(f||0)/500):(f)=>f?.75-1.5*.6:.75;
    return .5;
  }
  if(type==='currentTransformer'){
    box(g,0,.32,0,.18,.18,3.2,0xc9803e);
    cyl(g,0,.32,0,.62,.55,0x2f3a40).rotation.x=Math.PI/2;
    cyl(g,0,.32,0,.3,.57,0x161b1e).rotation.x=Math.PI/2;
    box(g,1.4,.2,0,.5,.4,1.55,ivory);
    return .95;
  }
  if(type==='voltSelector'){
    body(2.3,.42,2.7,0x8d969b);
    box(g,0,.45,0,1.5,.05,1.5,0x1d2327);
    const knob=pivot(0,.56,0);
    cyl(knob,0,0,0,.36,.16,0x23292d);
    box(knob,0,.1,-.2,.1,.06,.44,0xf2f2ee);
    p.dial=knob;p.dialStep=Math.PI/4;p.dialZero=Math.PI*.75;
    return .72;
  }
  if(type==='timeSwitch'){
    body(1.45,.76,1.95);
    cyl(g,0,.8,0,.5,.06,0xf4f4f0);
    cyl(g,0,.8,0,.52,.04,0x2a6fb0);
    const hand=pivot(0,.85,0);
    box(hand,0,0,-.22,.06,.03,.44,ink);
    p.dial=hand;p.dialStep=Math.PI;p.dialZero=0;
    return 1.0;
  }
  if(type==='pirSwitch'){
    box(g,0,.12,0,1.2,.24,1.2,0x3e474d);
    box(g,0,.31,0,1.36,.12,1.36,0xf3f2ec);
    cyl(g,0,.42,0,.34,.12,0xf6f6f2);
    p.lens=cyl(g,0,.52,0,.24,.1,ivory);
    return .78;
  }
  if(type==='surgeProtector'){
    body(1.45,.86,1.75);
    box(g,0,.9,0,1.1,.06,1.2,0x57616a);
    p.lens=box(g,.32,.94,-.3,.26,.04,.2,ivory);
    return 1.1;
  }
  if(type==='earthRod'){
    cyl(g,0,.03,0,.6,.06,0x6b5a45);
    cyl(g,0,.5,0,.08,1.0,0xc9803e);
    box(g,0,.72,0,.3,.2,.3,brass);
    return .85;
  }
  if(type==='ceilingFan'){
    cyl(g,0,.1,0,.4,.2,ivory);
    cyl(g,0,.55,0,.06,.8,steel);
    const spin=pivot(0,1.02,0);
    cyl(spin,0,0,0,.42,.3,0xf3f2ec);
    for(let i=0;i<3;i++){const arm=group();arm.rotation.y=i*Math.PI*2/3;spin.add(arm);box(arm,1.0,0,0,1.35,.04,.34,0x8a6a48);}
    p.spin=spin;
    return 1.25;
  }
  if(/^fuse/i.test(type)){
    p.leds=[];p.ledMode='manual';p.ledOn=0xd8402f;p.ledOff=ivory;
    for(const x of columns){
      box(g,x,.16,0,.56,.32,1.62,ivory);
      const cartridge=cyl(g,x,.43,0,.16,1.03,ivory);cartridge.rotation.x=Math.PI/2;p.leds.push(cartridge);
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
      // Trip flag: turns orange and pops up when the relay has tripped.
      p.leds=[box(g,-.28,1.1,.36,.34,.05,.16,0x3a4348)];p.ledMode='manual';p.ledOn=0xff7a1a;p.ledOff=0x3a4348;
      p.press=p.leds[0];p.pressUp=0;p.pressDown=.07;p.pressBase=1.1;
    }else{
      p.leds=[-.39,-.17].map(x=>cyl(g,x,.95,-.35,.067,.07,0x2c4a25));p.ledMode='powered';p.ledOn=0x6dff5a;p.ledOff=0x2c4a25;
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
    else{p.leds=[cyl(g,.38,.46,.2,.06,.05,0x5a2a26)];p.ledMode='blink';p.ledOn=0xff4a3a;p.ledOff=0x5a2a26;}
    return .83;
  }
  if(type==='e3z'){
    for(const x of [-.58,.58]){
      box(g,x,.47,0,.40,.88,.55,ink);
      cyl(g,x-Math.sign(x)*.214,.63,0,.13,.05,red,true);
      (p.leds||=[]).push(cyl(g,x,.96,0,.055,.045,0x6b5a2a));
    }
    p.ledMode='active';p.ledOn=0xffb21e;p.ledOff=0x6b5a2a;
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
    p.pumpLeds=[-.38,.38].map(x=>cyl(g,x,.73,.28,.12,.09,0x234a33));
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
    body(1.28,.39,1.27,0xe4b332);
    const cap=group();g.add(cap);cyl(cap,0,.52,0,.22,.24,ink);
    // Latched (pressed) mushroom turns darker so the locked-in state is visible from above.
    p.leds=[cyl(cap,0,.72,0,.48,.23,red)];p.ledMode='manual';p.ledOn=0x7d1712;p.ledOff=red;
    p.press=cap;p.pressUp=0;p.pressDown=-.2;return 1.03;
  }
  if(/^roller|^limit/i.test(type)){
    body(.82,.46,.97,0x51778a);
    const lever=group();g.add(lever);lever.position.set(0,.57,0);
    box(lever,.38,0,0,.86,.12,.12,steel);cyl(lever,.78,.08,0,.18,.15,ink);
    p.lever=lever;return .96;
  }
  if(/buzzer|siren|^ring$/i.test(type)){
    cyl(g,0,.30,0,.53,.57,ink);
    cyl(g,0,.61,0,.58,.09,type==='ring'?steel:red);
    for(let i=-2;i<=2;i++)box(g,0,.668,i*.13,.59,.022,.05,ink);
    // Sound rings above the device while it is energised.
    p.waves=[0,1,2].map(i=>{const w=ring(g,.8+i*.12,.42+i*.2,0xffc24a);w.visible=false;return w;});
    return .89;
  }
  if(/diode/i.test(type)){
    cyl(g,0,.24,0,.035,1.98,steel).rotation.x=Math.PI/2;
    cyl(g,0,.24,0,.17,.89,ink).rotation.x=Math.PI/2;
    cyl(g,0,.24,.29,.175,.09,steel).rotation.x=Math.PI/2;return .63;
  }
  if(type==='magneticBallast'||type==='glowStarter'){
    if(type==='glowStarter'){cyl(g,0,.38,0,.31,.74,ivory);p.lens=cyl(g,0,.78,0,.12,.06,0x9a9580);}
    else{body(1.47,.48,.61,steel);box(g,0,.51,0,.79,.11,.62,ivory);}
    return .96;
  }
  return 0;
}
