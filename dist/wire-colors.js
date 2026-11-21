// Source identity comes from the solved net, never the editable device label.
export function conductorClass(potentials,active){
 if(!active)return '';
 const names=[...new Set([...potentials].map(p=>p==='G'?'PE':p))];
 if(names.length===1&&names[0]==='DC+')return 'conductor-dc-positive';
 if(names.length===1&&names[0]==='DC-')return 'conductor-dc-negative';
 return names.length===1&&['L1','L2','L3','N','PE'].includes(names[0])?'conductor-'+names[0]:'';
}
export const conductorCSS=`
.wire.conductor-L1 .wire-path{stroke:#955332}
.wire.conductor-L2 .wire-path{stroke:#202124}
.wire.conductor-L3 .wire-path{stroke:#80858b}
.wire.conductor-N .wire-path{stroke:#259cde}
.wire[class*="conductor-"] .wire-path{stroke-width:2.8}
.wire.conductor-PE .wire-path{stroke:#16843d;stroke-width:3.6}
.pe-stripe{display:none;fill:none;pointer-events:none;vector-effect:non-scaling-stroke}
.wire.conductor-PE .pe-stripe{display:block;stroke:#ffe34b;stroke-width:3.6;stroke-dasharray:7 7;stroke-linecap:butt}
.wire.conductor-dc-positive .wire-path{stroke:#c62828}
.wire.conductor-dc-negative .wire-path{stroke:#fff;stroke-width:1.8;stroke-linecap:round}
.dc-outline{display:none;fill:none;pointer-events:none;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.wire.conductor-dc-negative .dc-outline{display:block;stroke:#798b99;stroke-width:3.4}
.wire.fault .dc-outline,.wire.fault-focused .dc-outline{display:none}
.wire.fault .wire-path{stroke:#d95353;stroke-width:3}
.wire.fault .pe-stripe,.wire.fault-focused .pe-stripe{display:none}
.wire.fault-focused .wire-path{stroke:#923cc3!important}
`;
export function conductorPath(d){return `<path class="dc-outline" d="${d}"/><path class="wire-path" d="${d}"/><path class="pe-stripe" d="${d}"/>`;}
