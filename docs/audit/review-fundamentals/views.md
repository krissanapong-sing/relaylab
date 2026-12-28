# E · 3D coverage

[scene.mjs](scene.mjs) compares both ends of each generated tube with the coordinates of its original pin (tolerance 0.001 scene units). [devices3d.mjs](devices3d.mjs) separately placed each of the 110 entries in both layouts and printed no missing terminal keys. Text has no pins. Wall consolidates supply symbols into an incoming strip. Model counts therefore differ. Chrome rendered each example twice at each viewport, once per layout, with one canvas and the trace counts below.

|Example|Layout|Models|Mapped pins|Traced wires|Wrong endpoints|Features inspected|
|---|---|---:|---|---|---:|---|
|One-way lighting|wall|2|6/6|3/3|0|S1 rocker, H1 lens+glow|
|One-way lighting|diagram|4|6/6|3/3|0|S1 rocker, H1 lens+glow|
|Two-way lighting|wall|3|10/10|5/5|0|S1 rocker, S2 rocker, H1 lens+glow|
|Two-way lighting|diagram|5|10/10|5/5|0|S1 rocker, S2 rocker, H1 lens+glow|
|Socket outlet + PE|wall|2|8/8|4/4|0|Q1 handle+breaker|
|Socket outlet + PE|diagram|5|8/8|4/4|0|Q1 handle+breaker|
|Photo switch|wall|2|7/7|4/4|0|PS1 leds, H1 lens+glow|
|Photo switch|diagram|4|7/7|4/4|0|PS1 leds, H1 lens+glow|
|Fluorescent lamp|wall|4|12/12|6/6|0|S1 rocker, H1 lens, ST1 lens|
|Fluorescent lamp|diagram|6|12/12|6/6|0|S1 rocker, H1 lens, ST1 lens|
|House distribution|wall|9|32/32|16/16|0|EM1 leds, CU1 handle+breaker, Q1 handle+breaker, Q2 handle+breaker, S1 rocker, H1 lens+glow|
|House distribution|diagram|12|32/32|16/16|0|EM1 leds, CU1 handle+breaker, Q1 handle+breaker, Q2 handle+breaker, S1 rocker, H1 lens+glow|
|Dimmer + incandescent|wall|2|6/6|3/3|0|S1 handle, H1 lens+glow|
|Dimmer + incandescent|diagram|4|6/6|3/3|0|S1 handle, H1 lens+glow|
|Three-point lighting|wall|4|14/14|7/7|0|S1 rocker, S2 rocker, S3 rocker, H1 lens+glow|
|Three-point lighting|diagram|6|14/14|7/7|0|S1 rocker, S2 rocker, S3 rocker, H1 lens+glow|
|Time switch + PIR|wall|4|12/12|8/8|0|KT1 dial, B1 lens, H1 lens+glow, H2 lens|
|Time switch + PIR|diagram|6|12/12|8/8|0|KT1 dial, B1 lens, H1 lens+glow, H2 lens|
|RCD, SPD and earth rod|wall|6|21/21|13/13|0|Q0 handle+breaker, F1 handle+breaker, Q1 handle+breaker, F2 lens|
|RCD, SPD and earth rod|diagram|8|21/21|13/13|0|Q0 handle+breaker, F1 handle+breaker, Q1 handle+breaker, F2 lens|
|Simple lighting|wall|2|6/6|3/3|0|S1 handle, H1 lens+glow|
|Simple lighting|diagram|4|6/6|3/3|0|S1 handle, H1 lens+glow|

During a separate Chrome desktop Wall run I exercised the 3D controls through their actuate callbacks and sampled transforms and materials. The B1, B2, B8 and basic switches moved and changed H1. Q1 moved on B3. PS1 and H1 changed together on B4. B5 switched H1 after warm-up. CU1, Q1, Q2 and S1 moved on B6. KT1 rotated and B1 changed colour with their respective lights on B9. F2 responded to Q0 but stayed lit on F1 or Q1 operation on B10. No photometric measurements were made.

### Optional browser probe

Open fundamentals.html?debug and run the selected case in 3D. In the console inspect before and after each action. The query enables the app's existing viewer diagnostics (dist/wiring-view-76.js).

```js
const parts = new Set(window.relaylabBench.connections.flatMap(w => w.ends.map(e => e.part)))
const sample = () => console.table([...parts].map(p => ({
  tag: p.tag, x: p.handle?.rotation.x, y: p.handle?.rotation.y,
  colour: p.lens?.material.color.getHexString(), light: p.glow?.intensity
})))
sample()
```

Repeat sample() after each change. For FE-13 compare with the short and frame printed by scene.mjs.

[Findings and teaching decision](report.md)
