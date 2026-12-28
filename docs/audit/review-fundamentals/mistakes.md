# D · Student mistakes

Run [mistakes.mjs](mistakes.mjs). Each row starts fresh. A link [a,i,b,j] joins device a pin i to device b pin j, all zero-based. Status and fault text are printed separately. The last probes edit generated example documents in memory. These are virtual circuits only. Judgments compare to the published exercise and program conventions, [1–5] in the report and text appendix, and [6] below.

|Item|Mistake introduced|Observed result and usefulness|
|---|---|---|
|1|Direct L1 to N|Short named, both conductors identified. Useful.|
|2|Open incandescent return|Dark as expected [2]. No open-end prompt.|
|3|Switch in N, open|Dark, L remains at lamp. No reminder of B1's stated mistake.|
|4|Socket L/N exchanged|Specifically calls out polarity.|
|5|Socket PE missing|Power and missing PE differentiated.|
|6|Socket PE to L1|Danger names X1 and L1. Good control for FE-10.|
|7|SPD PE missing|F2-style message names missing PE.|
|8|SPD PE live|Fault identifies live PE, status says missing. FE-11.|
|9|Fan PE live|Powered without fault. FE-10.|
|10|Lamp returns through PE|Warning identifies the load and N as intended return.|
|11|Incandescent between L1 and L2|Dark, no message. Physical response unconfirmed without lamp rating.|
|12|Night with photo N open|Off, names L/N supply requirement.|
|13|Timer ON without N|Off, same useful supply prompt.|
|14|PIR active without N|Detection shown separately from missing supply.|
|15|N bypass on lamp|Trip names return outside Q1 and remedy [5].|
|16|L bypass on lamp|Trip names missing phase path [5].|
|17|One pole reversed|Trip explains same-direction current [5].|
|18|PE return downstream of Q1|Trip plus specific lamp return warning [5].|
|19|Socket N–PE jumper|Endpoint fault plus a second “behind” message, see FE-11.|
|20|Open CT secondary with lamp on primary|Danger text names S1/S2. This is a local state, not a global fault.|
|21|Panel ammeter across L/N|Short visible and meter mentions CT.|
|22|Control transformer on L/N|States the model threshold explicitly.|
|23|Reversed LED supply|Dark, generic L/N check. Does not name reversal. Physical response unconfirmed.|
|24|Vent fan returns to PE|Off, no diagnostic. Compare the lamp warning.|
|25|DC supply powering work light, input N bypass|Q1 trips and names the supply.|
|26|Emergency light N bypass|Reports ready. Standby current and pickup unknown, unconfirmed.|
|27|AC/DC supply PE live|Supply enabled, no warning. FE-10.|
|28–31|B6 X1 and B10 F2 each with N/PE exchanged, PE removed, live PE, or direct N–PE jumper|Exchange gives specific socket text but generic SPD text. Removal explained. Live and jumped cases below.|
|32–35|Feed L1 alone into PE bar, six-way PE-IN, main PE-IN or PE junction|No fault on any of the four, FE-10.|

[Findings and teaching decision](report.md)
