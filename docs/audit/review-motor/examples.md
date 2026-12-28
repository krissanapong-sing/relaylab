# B · Examples

Compare dist/example-guides.js:4–135,237–305 with `node docs/audit/review-motor/sequences.mjs`. Each bare tag pulses then releases, + holds, - clears, = sets an index, numbers wait in seconds. Output suppresses repeats and prints active tags, slash frame and c for count. Engine steps of 50 ms exercise the timing independently of browser speed. In Chrome opened each example, Run, tapped or clicked each interactive symbol twice (five pulses on counter, seven selector steps), checked selection and Reset at all three sizes. Counts below include linked sensors. Browser taps check targeting. Sustained holds and overlapping commands use the engine. No exception or contradiction in these nominal sequences.

|Example|Targets and sequence compared with guide|Observed|
|---|---|---|
|labBoxes|2 · belt cycle then B1/B2|Y1 on items 2 and 4, stopped at 5|
|labDamper|1 · open then close|fan waits for full travel, stops on return|
|labHoist|3 · jog, challenge UP with DOWN, limits, Q1|KU holds priority, release stops, H1 frames 4/2 at top/bottom|
|labDoor|4 · up, down, B1 obstruct then clear, Q1|KD drops, travel resumes to bottom|
|labBooster|3 · low/high/low demand, Q1/Q2|lead alternates, overlap under high demand, warning cycles|
|labTank|0 · 30 s|pump cycles, H1 changes 2/4, thresholds 80/25 in plant-model.js:228|
|labHeat|0 · 30 s|heater cycles, 65/48 in plant-model.js:233|
|motorSCL4|0 · stop and cross both Z links on fresh runtime|frame 1 to 2|
|hold|4 · start, release, stop, restart, trip F2, Q1|holds, drops on stop/trip. Q1 alone leaves KM1 held, reclosing restarts M1|
|timer|1 · interrupt after 2 s, restart|H1 waits full 3 s then drops immediately on opening|
|reverse|5 · command opposite while held, stop and reverse, trip|blocked until stop, L3/L2/L1 at U/V/W on reverse|
|star|4 · sample before/after 5 s, stop, restart, trip|KM2 then KM3, W2/U2/V2 receive L1/L2/L3|
|counter|1 · repeat S1|third pulse lights H1, fourth keeps it on|
|motorDC|1 · cross twice|H1 motor frames 2/1/2|
|twoStation|4 · S2/S0 then S1/S3|both pairs start and stop|
|sequence|3 · S2 before S1 then S1/S2/S0|neither, first, both, neither|
|offDelay|1 · interrupt rundown, run down again|M1 bridges interruption, stops after 5 s|
|panelMeter|1 · 0 through 6 and back|unavailable, 230 and 400 groups, unavailable. P2 indicates current and H1 on|

Additional suggested experiments such as adding a third station were outside the supplied circuit sequences.
