import './messages.js';
// Thai search aliases preserve the original component names and symbols.
const aliases=[
 [/fluorescent/, (globalThis.relayWord?.("model047"))],[/ballast/,(globalThis.relayWord?.("model048"))],[/starter/,(globalThis.relayWord?.("model049"))],[/socket/,(globalThis.relayWord?.("model050"))],[/one-way/,(globalThis.relayWord?.("model051"))],[/two-way/,(globalThis.relayWord?.("model052"))],[/photo switch/,(globalThis.relayWord?.("model053"))],[/dimmer/,(globalThis.relayWord?.("model054"))],[/consumer unit/,(globalThis.relayWord?.("model055"))],[/energy meter/,(globalThis.relayWord?.("model056"))],[/busbar/,(globalThis.relayWord?.("model057"))],
 [/light|lamp/, (globalThis.relayWord?.("model058"))],
 [/switch|button|isolator|roller|breaker|fuse switch/, (globalThis.relayWord?.("model059"))],
 [/button|emergency/, (globalThis.relayWord?.("model060"))],
 [/relay|coil|contactor|contact/, (globalThis.relayWord?.("model061"))],
 [/coil|solenoid/, (globalThis.relayWord?.("model062"))],
 [/contactor/, (globalThis.relayWord?.("model063"))],
 [/contact|contactor/, (globalThis.relayWord?.("model064"))],
 [/delay|timer|flasher|blink/, (globalThis.relayWord?.("model065"))],
 [/motor/, (globalThis.relayWord?.("model066"))],
 [/breaker|rcbo|rccb|isolator/, (globalThis.relayWord?.("model067"))],
 [/fuse/, (globalThis.relayWord?.("model068"))], [/overload/, (globalThis.relayWord?.("model069"))],
 [/battery/, (globalThis.relayWord?.("model070"))], [/source|power|battery|generator/, (globalThis.relayWord?.("model071"))],
 [/phase/, (globalThis.relayWord?.("model072"))], [/neutral|phase n/, (globalThis.relayWord?.("model073"))],
 [/ground|earth/, (globalThis.relayWord?.("model074"))], [/diode/, (globalThis.relayWord?.("model075"))],
 [/buzzer|bell|ring/, (globalThis.relayWord?.("model076"))], [/siren/, (globalThis.relayWord?.("model077"))],
 [/junction|connection/, (globalThis.relayWord?.("model078"))], [/generator/, (globalThis.relayWord?.("model079"))],
 [/sensor|roller/, (globalThis.relayWord?.("model080"))],
 [/text/, (globalThis.relayWord?.("model081"))], [/counter/, (globalThis.relayWord?.("model082"))], [/arrow/, (globalThis.relayWord?.("model083"))]
];
export function matchesCatalogSearch(d,query){const q=query.trim().toLocaleLowerCase();if(!q)return true;const base=[d.name,d.englishName,d.type,d.refName,d.prefix,d.group].filter(Boolean).join(' ').toLocaleLowerCase();const words=aliases.filter(([re])=>re.test(base)).map(([,terms])=>terms).join(' ');return (base+' '+words).includes(q);}
