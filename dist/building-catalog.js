import {localizeExisting} from './messages.js';
const notes={
 consumerUnit6:(globalThis.relayWord?.("ui279")),
 fluorescentTube:(globalThis.relayWord?.("ui280")),
 magneticBallast:(globalThis.relayWord?.("ui281")),
 glowStarter:(globalThis.relayWord?.("ui282")),
 socketOutlet:(globalThis.relayWord?.("ui283")),
 photoSwitch:(globalThis.relayWord?.("ui284")),
 dimmerSwitch:(globalThis.relayWord?.("ui285")),
 consumerUnit:(globalThis.relayWord?.("ui286")),
 energyMeter:(globalThis.relayWord?.("ui287")),
 neutralBar:(globalThis.relayWord?.("ui288")),
 earthBar:(globalThis.relayWord?.("ui289"))
};
const rows=[
 ['consumerUnit6','Consumer Unit · 6 Circuit Breakers','consumerUnit6','CU',[[-160,-60],[-120,-60],[-60,-120],[-20,80],[20,80],[60,80],[100,80],[140,80],[180,80],[-240,-20],[-20,-80],[-240,0],[-240,20],[-240,40],[-240,60],[-240,80],[20,-80],[60,-80],[100,-80],[140,-80],[180,-80]],['L-IN','N-IN','PE-IN','L1','L2','L3','L4','L5','L6','N1','PE1','N2','N3','N4','N5','N6','PE2','PE3','PE4','PE5','PE6'],580,340],
 ['oneWaySwitch','One-Way Switch','switch','S',[[0,-40],[0,40]],['L','L′'],80,100],
 ['twoWaySwitch','Two-Way Switch','changeover','S',[[0,-40],[-20,40],[20,40]],['COM','1','2'],100,100],
 ['incandescentLamp','Incandescent Lamp','buildingLamp','H',[[0,-40],[0,40]],['L','N'],90,100],
 ['socketOutlet','Socket Outlet 2P+E','socketOutlet','X',[[-40,-40],[0,-40],[40,-40]],['L','N','PE'],120,100],
 ['fluorescentTube','Fluorescent Tube 4-Pin','fluorescentTube','H',[[-80,-20],[-80,20],[80,-20],[80,20]],['A1','A2','B1','B2'],180,90],
 ['magneticBallast','Magnetic Ballast','magneticBallast','B',[[-40,0],[40,0]],['1','2'],100,70],
 ['glowStarter','Glow Starter','glowStarter','ST',[[-40,0],[40,0]],['1','2'],100,70],
 ['photoSwitch','Photo Switch 3-Wire','photoSwitch','PS',[[-40,-40],[40,-40],[0,40]],['L','N','L′'],120,100],
 ['dimmerSwitch','Dimmer Switch','dimmerSwitch','D',[[0,-40],[0,40]],['L','L′'],90,100],
 ['neutralBar','Neutral Busbar 4-Way','buildingBar','NB',[[-60,20],[-20,20],[20,20],[60,20]],['N1','N2','N3','N4'],150,65],
 ['earthBar','PE Busbar 4-Way','buildingBar','EB',[[-60,20],[-20,20],[20,20],[60,20]],['PE1','PE2','PE3','PE4'],150,65],
 ['consumerUnit','Consumer Unit Main 2P','buildingMain','CU',[[-40,-60],[40,-60],[-40,60],[40,60],[80,0],[80,40]],['L-IN','N-IN','L-OUT','N-OUT','PE-IN','PE-OUT'],200,150],
 ['energyMeter','Energy Meter 1-Phase','energyMeter','EM',[[-60,60],[-20,60],[20,60],[60,60]],['L-IN','L-OUT','N-IN','N-OUT'],160,140]
];
export const buildingCatalog=Object.fromEntries(rows.map(([type,name,behavior,prefix,terminals,nodeLabels,width,height])=>[type,{type,name,refName:type,englishName:name,group:'Building Wiring',shape:'building',behavior,prefix,poles:1,terminals,nodeLabels,width,height,listed:true,building:true,note:notes[type]||(globalThis.relayWord?.("ui290")),positions:type==='dimmerSwitch'?3:undefined}]));
