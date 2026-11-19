export function addPowerDevices(catalog){
 function unit(type,name,group,prefix,labels,mark,shape='powerUnit'){
  const pairCount=Math.ceil(labels.length/2),positions=labels.map((_,i)=>[(Math.floor(i/2)-(pairCount-1)/2)*40,i%2?40:-40]);
  catalog[type]={type,name,englishName:name,group,prefix,mark,shape,refName:type,nodeLabels:labels,terminals:positions,width:Math.max(92,pairCount*40+12),height:80,poles:pairCount,listed:true};
 }
 unit('overloadChangeover','Overload relay · NC + NO','Protections','F',['95','96','97','98'],'θ');
 Object.assign(catalog.counter,{listed:true,refName:'counter',group:'Coils',nodeLabels:['A1','A2'],width:80,height:80});
 unit('voltMeter','Voltmeter','Others','P',['V','COM'],'V');
 unit('mechanicalLock','Mechanical interlock','Contactors','K',[],'⇄');
 unit('controlTransformer','Control transformer','Sources','T',['H1','H2','X1','X2'],'~ ∥ ~');
 unit('timerDIN','DIN timer relay','Coils','KT',['A1','A2','15','16','18'],'T');
 unit('interface2CO','Interface relay 2CO','Coils','K',['A1','A2','11','12','14','21','22','24'],'2CO');
 for(const [type,name,mark] of [['pnp','Proximity sensor PNP','PNP'],['npn','Proximity sensor NPN','NPN'],['photoSensor','Photoelectric sensor PNP','↘ PNP']])
  unit(type,name,'Switches','B',['BN +','BU −','BK'],' '+mark);
 for(const [type,name,mark] of [['floatSensor','Float switch','Level'],['pressureSensor','Pressure switch','p >'],['thermostat','Thermostat','ϑ >'],['ptcRelay','PTC thermistor relay','PTC']])
  unit(type,name,'Switches','B',type==='ptcRelay'?['A1','A2','11','12','14']:['13','14'],mark);
 unit('revMotor','Reversible Motor · 3-wire','Motors','M',['COM','CW','CCW','PE'],'M','revMotor');
 unit('fieldMotor','DC motor · separate field','Motors','M',['A1','A2','F1','F2','PE'],'M','fieldMotor');
 // Keep changeover common above its two throws and keep the supply pair at the left.
 for(const type of ['timerDIN','interface2CO','ptcRelay']){
  const d=catalog[type],dual=type==='interface2CO';
  d.terminals=dual?[[-80,-40],[-80,40],[-15,-40],[-35,40],[5,40],[65,-40],[45,40],[85,40]]:[[-40,-40],[-40,40],[20,-40],[0,40],[40,40]];
  d.width=dual?200:120;
 }
 for(let n=1;n<=16;n++){const type='strip'+n;unit(type,'Terminal strip · '+n,'Others','X',Array.from({length:n*2},(_,i)=>String(1+(i>>1))),'X');catalog[type].listed=n===4;}
 Object.assign(catalog.motorSCL4,{name:'Single-Phase Motor · Capacitor-start (U1-U2, Z1-Z2)',refName:'motorSCL4',nodeLabels:['U1','U2','Z1','Z2','PE'],terminals:[[-60,-40],[60,-40],[-60,40],[60,40],[80,0]],width:160});
 
}
