# E · Panel and Diagram

## MC07 · Medium · Dahlander low and high animate identically

Motor Control. From the repository root generate a disposable circuit with `node docs/audit/review-motor/speeds.mjs > speeds.json` (use UTF-8). Open it on a blank sheet in motor.html?debug. M1 uses the low connection of MC01 and M2 uses the valid high connection with the same phase order. Open Equipment 3D → Panel → Run. Watch the shaft marks together. For a precise comparison repeat this expression in the browser console during Run.

```js
[...new Set(window.relaylabBench.connections.flatMap(l => l.ends.map(e => e.part)))]
  .filter(p => p.rotor)
  .map(p => [p.tag, p.stateEl.textContent, p.rotor.rotation.x])
```

Expected a visibly faster second marker given the two labels and the educational ratio in dist/device-guides.js:870–872 (also see ABB §4.12 in A). This concerns relative motion only. Observed ความเร็วต่ำ Δ and ความเร็วสูง YY with identical angle pairs 3.75/3.75, 7.5/7.5 and 11/11 radians. dist/wiring-bench-76.js:384–387 handles direction but uses the same rate for every running frame. Scale the high frames of this type or explicitly label motion as direction-only.

## Coverage

Chrome opened all 18 examples in Equipment 3D at 810×1080 and 1080×810 with touch then desktop, started simulation, selected both layouts and checked canvas and wire menu. Desktop debug callback pass exercised the exposed connected inputs, including selector steps, DC shaft reversal, Q1 lever, F2 indicator, timer LEDs and lamp response. Star run included a 5.3 s wait. Input callbacks bypass picking.

Run each.mjs for every library insertion in both layouts (no missing ports, silent success), scene.mjs for each example. These Node probes use low-detail scene geometry. They compare port keys and both ends of the wire path to the mapped coordinates within 0.001 scene units. Grouped panel parts can share one housing. Features are selected mesh properties, not an exhaustive animation inventory. No endpoint discrepancies. No claim about hidden labels, intermediate routing collisions or every moving surface.

|Example|Layout|Part records|Ports|Wires|Bad ends or missing wires|Selected mesh properties|
|---|---|---|---|---|---|---|
|Five-Box Conveyor Counter|panel|5|20/20|10/10|0|B1 leds, B2 leds, Y1 leds|
|Five-Box Conveyor Counter|diagram|10|20/20|10/10|0|B1 leds, B2 leds, Y1 leds|
|AHU Damper and Fan|panel|3|18/18|8/8|0|S1 handle|
|AHU Damper and Fan|diagram|8|18/18|8/8|0|S1 handle|
|Chain Hoist Control|panel|7|48/48|29/29|0|Q1 handle+breaker|
|Chain Hoist Control|diagram|11|48/48|29/29|0|Q1 handle+breaker|
|Rolling Door with Safety Beam|panel|8|51/51|30/30|0|B1 leds, Q1 handle+breaker|
|Rolling Door with Safety Beam|diagram|12|51/51|30/30|0|B1 leds, Q1 handle+breaker|
|Duplex Booster Pump Control|panel|9|55/55|29/29|0|B1 leds, H1 light, Q1 handle+breaker, Q2 handle+breaker|
|Duplex Booster Pump Control|diagram|15|55/55|29/29|0|B1 leds, H1 light, Q1 handle+breaker, Q2 handle+breaker|
|Tank Level and Flow Control|panel|5|22/22|11/11|0||
|Tank Level and Flow Control|diagram|10|22/22|11/11|0||
|Thermostatic Oven Control|panel|3|13/13|7/7|0|E1 leds, B1 leds|
|Thermostatic Oven Control|diagram|6|13/13|7/7|0|E1 leds, B1 leds|
|Single-phase · 4 terminals|panel|1|7/7|4/4|0||
|Single-phase · 4 terminals|diagram|3|7/7|4/4|0||
|Start / Stop|panel|7|42/42|23/23|0|H1 lens+glow, Q1 handle+breaker, F2 leds|
|Start / Stop|diagram|11|42/42|23/23|0|H1 lens+glow, Q1 handle+breaker, F2 leds|
|On-delay timer|panel|3|10/10|6/6|0|S1 handle, KT1 leds, H1 lens+glow|
|On-delay timer|diagram|5|10/10|6/6|0|S1 handle, KT1 leds, H1 lens+glow|
|Forward / Reverse|panel|8|54/54|33/33|0|Q1 handle+breaker, F2 leds|
|Forward / Reverse|diagram|12|54/54|33/33|0|Q1 handle+breaker, F2 leds|
|Star / Delta control|panel|9|63/63|39/39|0|KT1 leds, Q1 handle+breaker, F2 leds|
|Star / Delta control|diagram|13|63/63|39/39|0|KT1 leds, Q1 handle+breaker, F2 leds|
|Pulse counter|panel|3|10/10|6/6|0|H1 lens+glow|
|Pulse counter|diagram|5|10/10|6/6|0|H1 lens+glow|
|DC Motor · CW / CCW|panel|2|9/9|4/4|0|S1 handle|
|DC Motor · CW / CCW|diagram|3|9/9|4/4|0|S1 handle|
|Start / Stop · 2 stations|panel|6|16/16|11/11|0|H1 lens+glow|
|Start / Stop · 2 stations|diagram|8|16/16|11/11|0|H1 lens+glow|
|Sequence start|panel|7|22/22|16/16|0|H1 lens+glow, H2 lens+glow|
|Sequence start|diagram|9|22/22|16/16|0|H1 lens+glow, H2 lens+glow|
|Off-delay run-on fan|panel|4|14/14|9/9|0|S1 handle, KT1 leds, H1 lens+glow|
|Off-delay run-on fan|diagram|7|14/14|9/9|0|S1 handle, KT1 leds, H1 lens+glow|
|Metered 3-phase board|panel|7|29/29|17/17|0|S1 dial, P1 needle, P2 needle, H1 lens+glow|
|Metered 3-phase board|diagram|9|29/29|17/17|0|S1 dial, P1 needle, P2 needle, H1 lens+glow|
