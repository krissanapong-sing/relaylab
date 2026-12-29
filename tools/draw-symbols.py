"""RelayLab symbol line work, drawn from scratch.

Every symbol keeps the ids, states (frames) and terminal positions the app already uses,
so saved circuits, wiring and simulation are unchanged. Only the drawings are produced
here, from a small set of primitives that follow IEC 60617 conventions.

Coordinates are the symbol's own box (e.g. 0..120 x 0..120); terminals sit on its edges.
Run:  python3 tools/draw-symbols.py [--review]
"""
import json, math, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "dist" / "reference-symbols.json"


def n(v):
    v = round(v, 2)
    return str(int(v)) if v == int(v) else f"{v:g}"


def P(*parts):
    return " ".join(parts)


def M(x, y):
    return f"M {n(x)},{n(y)}"


def line(x1, y1, x2, y2):
    return f"M {n(x1)},{n(y1)} L {n(x2)},{n(y2)}"


def thin(*parts):
    """Mechanical links, operators and marks inside a symbol: drawn in the fine line weight."""
    return "«" + P(*parts) + "»"


def split_weights(d):
    """Separate the fine lines of a drawing from its conductors, contacts and outlines."""
    fine = " ".join(p for p in re.findall("«([^»]*)»", d) if p.strip())
    return re.sub(" +", " ", re.sub("«[^»]*»", "", d)).strip(), fine


def poly(*pts, close=False):
    s = "M " + " L ".join(f"{n(x)},{n(y)}" for x, y in pts)
    return s + (" Z" if close else "")


def rect(x, y, w, h):
    return poly((x, y), (x + w, y), (x + w, y + h), (x, y + h), close=True)


def circle(cx, cy, r):
    return (f"M {n(cx - r)},{n(cy)} A {n(r)},{n(r)} 0 1 0 {n(cx + r)},{n(cy)} "
            f"A {n(r)},{n(r)} 0 1 0 {n(cx - r)},{n(cy)}")


def ellipse(cx, cy, rx, ry):
    return (f"M {n(cx - rx)},{n(cy)} A {n(rx)},{n(ry)} 0 1 0 {n(cx + rx)},{n(cy)} "
            f"A {n(rx)},{n(ry)} 0 1 0 {n(cx - rx)},{n(cy)}")


def arc(x1, y1, x2, y2, r, sweep, large=0):
    return f"M {n(x1)},{n(y1)} A {n(r)},{n(r)} 0 {large} {sweep} {n(x2)},{n(y2)}"


def dashes(x1, x2, y, dash=5.5, gap=3.5):
    """Horizontal dashed line drawn as separate strokes (the renderer has one style per path)."""
    a, b = sorted((x1, x2))
    out, x = [], b
    while x - dash > a - 0.01:
        out.append(line(x, y, x - dash, y))
        x -= dash + gap
    if x - a > 1.5:
        out.append(line(x, y, a, y))
    return P(*out)


# ---------------------------------------------------------------- contacts
# A contact on a vertical conductor at x, terminals at y=0 and y=H (H usually 120).
FIX = 37      # end of the upper fixed contact
PIV = 83      # pivot of the moving blade
OP_Y = 60     # height where operators and links attach to the blade


def blade_x(px, py, tx, ty, y=OP_Y):
    return px + (tx - px) * (py - y) / (py - ty)


def no_contact(x, closed, H=120):
    """Normally open: blade leans left at rest, stands upright when operated."""
    tip = (x - 1.6, FIX - 2) if closed else (x - 15, FIX + 1)
    return P(line(x, 0, x, FIX), line(x, PIV, x, H), line(x, PIV, *tip)), blade_x(x, PIV, *tip)


def nc_contact(x, opened, H=120):
    """Normally closed: hook to the right, blade rests across it, swings clear when operated."""
    tip = (x + 27, FIX + 2.5) if opened else (x + 16, FIX - 1.5)
    return P(poly((x, 0), (x, FIX + 4), (x + 17, FIX + 4)), line(x, PIV, x, H), line(x, PIV, *tip)), blade_x(x, PIV, *tip)


def changeover(x, operated, H=120, left=None, right=None):
    """Common on top, two fixed contacts below with hooks pointing in, blade pivots at the top."""
    left = x - 30 if left is None else left
    right = x + 30 if right is None else right
    tip = (x + 19, PIV) if operated else (x - 19, PIV)
    hooks = P(poly((left, H), (left, PIV - 5), (left + 17, PIV - 5)), poly((right, H), (right, PIV - 5), (right - 17, PIV - 5)))
    return P(line(x, 0, x, FIX), line(x, FIX, *tip), hooks), x + (tip[0] - x) * (OP_Y - FIX) / (PIV - FIX)


# ---------------------------------------------------------------- operators
# Each operator is drawn to the left of a link that ends at the blade (bx, OP_Y).
def link(bx, to_x):
    return dashes(to_x, bx - 1.2, OP_Y)


def op_push(bx, L=30):
    """Push button: dashed stem and an 'E' shaped button head."""
    x = bx - L
    return thin(link(bx, x), poly((x + 9, OP_Y - 10), (x, OP_Y - 10), (x, OP_Y + 10), (x + 9, OP_Y + 10)))


def op_mushroom(bx, L=36, positive=False):
    """Emergency stop (EN 60617-07-07-06): mushroom head, a detent (the V: it stays in until reset)
    and, for a break contact, the arrow in a circle for positive (direct) opening."""
    x = bx - L
    v = x + 20
    parts = [line(bx - 1.2, OP_Y, bx - 5, OP_Y), line(bx - 7.5, OP_Y, v + 5, OP_Y),
             poly((v + 5, OP_Y), (v, OP_Y + 7), (v - 5, OP_Y)), dashes(x, v - 5, OP_Y),
             line(x, OP_Y - 10, x, OP_Y + 10), arc(x, OP_Y - 10, x, OP_Y + 10, 10, 0) + " Z"]
    if positive:
        cx, cy = x + 13, OP_Y - 17
        parts += [circle(cx, cy, 8), line(cx - 4.5, cy, cx + 4.5, cy), poly((cx + 1, cy - 3.2), (cx + 4.5, cy), (cx + 1, cy + 3.2))]
    return thin(*parts)


def op_mushroom_nc(bx):
    return op_mushroom(bx, positive=True)


def op_latch(bx, L=30):
    """Stay-put manual switch: stepped handle."""
    x = bx - L
    return thin(link(bx, x), poly((x + 9, OP_Y - 10), (x, OP_Y - 10), (x, OP_Y + 10), (x - 9, OP_Y + 10)))


def op_roller(bx, L=26):
    x = bx - L
    return thin(link(bx, x - 10), circle(x - 10, OP_Y, 10))


def op_cam(bx):
    """Cam follower: a small triangle riding on the blade."""
    return thin(poly((bx - 1, OP_Y + 10), (bx - 13, OP_Y - 6), (bx - 1.5, OP_Y - 12), close=True))


def op_box(bx, L=26, letter=None):
    x = bx - L
    return thin(link(bx, x), rect(x - 20, OP_Y - 10, 20, 20))


def op_float(bx, L=26):
    """Liquid level: float body with a short mast."""
    x = bx - L
    return thin(link(bx, x), arc(x - 26, OP_Y, x, OP_Y, 17, 1), arc(x - 26, OP_Y, x, OP_Y, 17, 0), line(x - 13, OP_Y - 5.5, x - 13, OP_Y - 12))


def op_temp(bx, L=28):
    """Temperature: theta sign."""
    x = bx - L
    return thin(link(bx, x), ellipse(x - 6, OP_Y, 5.5, 10), line(x - 11.5, OP_Y, x - 0.5, OP_Y))


def op_pressure_box(bx, L=26):
    x = bx - L
    return thin(link(bx, x), rect(x - 20, OP_Y - 10, 20, 20))


def letter_P(x, y, s=1.0):
    """A bold 'P' as a filled outline (box 9x14 at top-left x,y)."""
    w, h, t = 9 * s, 14 * s, 2.6 * s
    bowl = 4.2 * s
    outer = (f"M {n(x)},{n(y + h)} V {n(y)} H {n(x + w - bowl)} "
             f"A {n(bowl)},{n(bowl)} 0 0 1 {n(x + w - bowl)},{n(y + 2 * bowl)} H {n(x + t)} V {n(y + h)} Z")
    inner = (f"M {n(x + t)},{n(y + t)} V {n(y + 2 * bowl - t)} H {n(x + w - bowl)} "
             f"A {n(bowl - t)},{n(bowl - t)} 0 0 0 {n(x + w - bowl)},{n(y + t)} Z")
    return outer + " " + inner


def delay_op(bx, kind):
    """Time-delay operator: two parallel lines into the blade, closed by arcs.
    on = arc bulging away from the blade, off = arc bulging toward it, onoff = both."""
    y1, y2 = OP_Y - 2.5, OP_Y + 2.5
    if kind == "on":
        x = bx - 38
        return thin(line(bx - 1, y1, x, y1), line(bx - 1, y2, x, y2), arc(x + 9.5, OP_Y - 9.5, x + 9.5, OP_Y + 9.5, 9.5, 0))
    if kind == "off":
        x = bx - 30
        return thin(line(bx - 1, y1, x, y1), line(bx - 1, y2, x, y2), arc(x - 9.5, OP_Y - 9.5, x - 9.5, OP_Y + 9.5, 9.5, 1))
    # on-off: two arcs back to back, ")(", touching where the lines end
    x = bx - 34
    return thin(line(bx - 1, y1, x, y1), line(bx - 1, y2, x, y2),
             arc(x - 9.5, OP_Y - 9.5, x - 9.5, OP_Y + 9.5, 9.5, 1), arc(x + 9.5, OP_Y - 9.5, x + 9.5, OP_Y + 9.5, 9.5, 0))


def thermal_op(bx):
    """Overload auxiliary (95-96 / 97-98): thermal step linkage."""
    return thin(poly((bx - 1, OP_Y), (bx - 9, OP_Y), (bx - 9, OP_Y - 11), (bx - 21, OP_Y - 11), (bx - 21, OP_Y), (bx - 29, OP_Y)))


VARIANT_OP = {2: lambda b: delay_op(b, "on"), 3: lambda b: delay_op(b, "off"),
              4: lambda b: delay_op(b, "onoff"), 5: thermal_op}


def suffix(k):
    return "" if k == 1 else f"_{k}"


# ---------------------------------------------------------------- builders
def relay_contacts(kind):
    """Auxiliary contacts with the 5 operator variants (plain, on/off/on-off delay, thermal)."""
    out = {}
    for k in range(1, 6):
        for state in (1, 2):
            op = (lambda b: "") if k == 1 else VARIANT_OP[k]
            out[f"mainPath{state}{suffix(k)}"] = contact_with(kind, state == 2, op)
    return out


def contact_with(kind, on, op, link_style="solid"):
    if kind == "no":
        c, b = no_contact(60, on)
        return P(c, op(b))
    if kind == "nc":
        c, b = nc_contact(60, on)
        return P(c, op(b))
    if kind == "con":
        c, b = changeover(60, on)
        return P(c, op(b))
    if kind == "nonc":
        c1, b1 = nc_contact(30, on)
        c2, b2 = no_contact(90, on)
        return P(c1, c2, thin(dashes(b1 + 1.2, b2 - 1.2, OP_Y)), op(b1))
    raise ValueError(kind)


def delay_contact(kind, delay):
    return {f"mainPath{s}": contact_with(kind, s == 2, lambda b: delay_op(b, delay)) for s in (1, 2)}


def switch(kind, operator):
    return {f"mainPath{s}": contact_with(kind, s == 2, operator) for s in (1, 2)}


def roller(kind):
    ops = {1: op_roller, 2: op_cam, 3: op_pressure_box, 4: op_float, 5: op_box, 6: op_temp}
    out = {}
    for k, op in ops.items():
        for s in (1, 2):
            out[f"mainPath{s}{suffix(k)}"] = contact_with(kind, s == 2, op)
    # the pressure box carries a 'P'; it moves with the operator
    for s in (1, 2):
        b = blade_for(kind, s == 2)
        out[f"textPath{s}"] = letter_P(b - 26 - 20 + 5, OP_Y - 7.5, 1.07)
    return out


def blade_for(kind, on):
    return {"no": no_contact, "nc": nc_contact, "con": changeover}[kind](60, on)[1] if kind != "nonc" else nc_contact(30, on)[1]


def crossover(operator):
    """Crossover (intermediate) switch: 1-4 / 3-2 crossed at rest, 1-2 / 3-4 straight when operated."""
    out = {}
    a, b = 30, 90
    stubs = P(poly((a, 0), (a, 38), (a + 14, 38)), poly((b, 0), (b, 38), (b - 14, 38)),
              poly((a, 120), (a, 82), (a + 14, 82)), poly((b, 120), (b, 82), (b - 14, 82)))
    cross = P(line(a + 12, 33, b - 12, 87), line(b - 12, 33, a + 12, 87))
    out["mainPath1"] = P(stubs, cross, operator(60, 38))
    straight = P(line(a, 0, a, 120), line(b, 0, b, 120), line(a - 5, 38, a + 5, 38), line(a - 5, 82, a + 5, 82),
                 line(b - 5, 38, b + 5, 38), line(b - 5, 82, b + 5, 82))
    out["mainPath2"] = P(straight, operator(a, 30))
    return out


def three_position(zero):
    """Selector with three positions. Pivot on top, blade to left / middle / right contact."""
    out = {}
    hooks = [poly((0, 120), (0, 80), (16, 80)), poly((120, 120), (120, 80), (104, 80))]
    if zero:
        hooks.append(line(50, 80, 70, 80))
    else:
        hooks.append(P(line(51, 80, 69, 80), line(60, 80, 60, 120)))
    tips = [(8, 86), (59, 86), (112, 86)]
    for i, tip in enumerate(tips, start=1):
        bx = 60 + (tip[0] - 60) * (OP_Y - 38) / (86 - 38)
        out[f"mainPath{i}"] = P(line(60, 0, 60, 38), line(60, 38, *tip), *hooks, op_latch(bx, 30))
    return out


def coil_box(x0=36, w=48, y0=48, h=24, cx=60):
    return P(rect(x0, y0, w, h), line(cx, 0, cx, y0), line(cx, y0 + h, cx, 120))


def coils():
    out = {}
    plain = coil_box()
    fill = rect(36, 48, 48, 24)
    out["coil"] = {"mainPath1": plain, "mainFill1": fill}
    xbox = P(line(50, 48, 50, 72), thin(line(36, 48, 50, 72), line(50, 48, 36, 72)))
    out["coilDelayOn"] = {"mainPath1": P(plain, xbox), "mainFill1": fill}
    out["coilDelayOff"] = {"mainPath1": P(plain, line(50, 48, 50, 72)), "mainFill1": fill, "mainFill2": rect(36, 48, 14, 24)}
    wide = P(rect(22, 48, 76, 24), line(60, 0, 60, 48), line(60, 72, 60, 120))
    out["coilDelayOnOff"] = {"mainPath1": P(wide, line(36, 48, 36, 72), line(50, 48, 50, 72), thin(line(36, 48, 50, 72), line(50, 48, 36, 72))),
                             "mainFill1": rect(22, 48, 76, 24), "mainFill2": rect(22, 48, 14, 24)}
    out["coilFlasher"] = {"mainPath1": P(plain, line(50, 48, 50, 72), thin(poly((38.5, 63), (40.8, 63), (40.8, 57), (45.2, 57), (45.2, 63), (47.5, 63)))), "mainFill1": fill}
    out["coilLatch"] = {"mainPath1": P(plain, thin(poly((45, 65), (60, 65), (60, 55), (75, 55)))), "mainFill1": fill}
    out["coilSolenoid"] = {"mainPath1": P(plain, thin(line(84, 60, 97, 60), poly((91, 48), (103, 48), (91, 72), (103, 72), close=True))), "mainFill1": fill}
    return out


def contactor(poles, nc=False):
    """Main contacts of a contactor: a contact per pole with the arc-quenching half circle, linked."""
    W = 60 * poles
    xs = [30 + 60 * i for i in range(poles)]
    out = {}
    for s in (1, 2):
        parts, blades = [], []
        for x in xs:
            if nc:
                c, b = nc_contact(x, s == 2)
                cap = arc(x, FIX - 6, x, FIX + 4, 5, 1) + " Z"
            else:
                c, b = no_contact(x, s == 2)
                cap = arc(x, FIX - 8, x, FIX + 2, 5, 0) + " Z"
            parts += [c, cap]
            blades.append(b)
        if poles > 1:
            parts.append(thin(dashes(min(blades) + 1.2, max(blades) - 1.2, OP_Y)))
        out[f"mainPath{s}"] = P(*parts)
    return out


def batch1():
    s = {}
    for ref, kind in (("contactNO", "no"), ("contactNC", "nc"), ("contactCON", "con"), ("contactNONC", "nonc")):
        s[ref] = relay_contacts(kind)
    for base, kind in (("NO", "no"), ("NC", "nc"), ("CON", "con"), ("NONC", "nonc")):
        s[f"contact{base}DelayOn"] = delay_contact(kind, "on")
        s[f"contact{base}DelayOff"] = delay_contact(kind, "off")
        s[f"button{base}"] = switch(kind, op_push)
        s[f"emergency{base}"] = switch(kind, op_mushroom if kind == "no" else op_mushroom_nc)
        s[f"switch{base}"] = switch(kind, op_latch)
        s[f"roller{base}"] = roller(kind) if kind != "nonc" else roller_nonc()
    s["buttonCrossover"] = crossover(op_push)
    s["switchCrossover"] = crossover(op_latch)
    s["switch3p"] = three_position(False)
    s["switch3p0"] = three_position(True)
    s.update(coils())
    for p in (1, 2, 3, 4):
        s[f"contactor{p}p"] = contactor(p)
        s[f"contactorNC{p}p"] = contactor(p, nc=True)
    return s


def roller_nonc():
    ops = {1: op_roller, 2: op_cam, 3: op_pressure_box, 4: op_float, 5: op_box, 6: op_temp}
    out = {}
    for k, op in ops.items():
        for s in (1, 2):
            out[f"mainPath{s}{suffix(k)}"] = contact_with("nonc", s == 2, op)
    for s in (1, 2):
        b = nc_contact(30, s == 2)[1]
        out[f"textPath{s}"] = letter_P(b - 26 - 20 + 5, OP_Y - 7.5, 1.07)
    return out


# ---------------------------------------------------------------- lettering
# Letters are outlines from Inter (SIL Open Font License), the app's own UI typeface.
_FONTS = {}


def _font(weight="Bold"):
    if weight not in _FONTS:
        from fontTools.ttLib import TTFont
        _FONTS[weight] = TTFont(f"/usr/share/fonts/opentype/inter/Inter-{weight}.otf")
    return _FONTS[weight]


def text(s, x, y, size, anchor="middle", weight="Bold"):
    """Filled outline of text s, baseline at y, anchored at x (start / middle / end)."""
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    f = _font(weight)
    cmap, gs, upm = f.getBestCmap(), f.getGlyphSet(), f["head"].unitsPerEm
    k = size / upm
    names = [cmap[ord(ch)] for ch in s]
    width = sum(f["hmtx"][g][0] for g in names) * k
    x0 = x - {"start": 0, "middle": width / 2, "end": width}[anchor]
    out, pen_x = [], x0
    for g in names:
        sp = SVGPathPen(gs, ntos=lambda v: n(v))
        gs[g].draw(TransformPen(sp, (k, 0, 0, -k, pen_x, y)))
        out.append(sp.getCommands())
        pen_x += f["hmtx"][g][0] * k
    return " ".join(c for c in out if c)


def text_width(s, size, weight="Bold"):
    f = _font(weight)
    cmap = f.getBestCmap()
    return sum(f["hmtx"][cmap[ord(ch)]][0] for ch in s) * size / f["head"].unitsPerEm


def wave(x, y, w, amp, t):
    """A filled tilde: one sine period of width w, stroke thickness t."""
    pts = []
    N = 40
    for i in range(N + 1):
        u = i / N
        px, py = x + u * w, y - amp * math.sin(u * 2 * math.pi)
        dx, dy = w, -amp * 2 * math.pi * math.cos(u * 2 * math.pi)
        L = math.hypot(dx, dy)
        pts.append((px, py, -dy / L, dx / L))
    top = [(px + nx * t / 2, py + ny * t / 2) for px, py, nx, ny in pts]
    bot = [(px - nx * t / 2, py - ny * t / 2) for px, py, nx, ny in reversed(pts)]
    return poly(*(top + bot), close=True)


def label_with_wave(s, cx, y, size, weight="Bold"):
    """'M3' followed by a drawn tilde, centred on cx."""
    tw = text_width(s, size, weight)
    ww = size * 0.92
    total = tw + size * 0.08 + ww
    x0 = cx - total / 2
    return P(text(s, x0, y, size, "start", weight), wave(x0 + tw + size * 0.08, y - size * 0.37, ww, size * 0.17, size * 0.13))


def machine(letter, phases, cx, y, size=30):
    """IEC 60617 machine lettering: the kind of machine above, phases and the wave below."""
    return P(text(letter, cx, y, size), label_with_wave(phases, cx, y + size * 0.98, size * 0.86))


def disc(cx, cy, r):
    return circle(cx, cy, r) + " Z"


def ring_band(cx, cy, r1, r2, a1=180, a2=360):
    """Filled arc band between radii r1<r2 from angle a1 to a2 (degrees, SVG y-down, 180=left, 270=top)."""
    def pt(r, a):
        return cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))
    large = 1 if (a2 - a1) > 180 else 0
    (ox1, oy1), (ox2, oy2) = pt(r2, a1), pt(r2, a2)
    (ix2, iy2), (ix1, iy1) = pt(r1, a2), pt(r1, a1)
    return (f"M {n(ox1)},{n(oy1)} A {n(r2)},{n(r2)} 0 {large} 1 {n(ox2)},{n(oy2)} L {n(ix2)},{n(iy2)} "
            f"A {n(r1)},{n(r1)} 0 {large} 0 {n(ix1)},{n(iy1)} Z")


def arrow_head_down(x, y, w=32, h=28):
    """Filled arrowhead pointing down, top edge centred at (x, y)."""
    return poly((x - w / 2, y), (x + w / 2, y), (x, y + h), close=True)


def triangle_ring(cx, cy, size, t):
    """Outline triangle (delta) as a filled ring."""
    h = size * math.sqrt(3) / 2
    o = [(cx, cy - h * 2 / 3), (cx + size / 2, cy + h / 3), (cx - size / 2, cy + h / 3)]
    s2 = size - 2 * t * math.sqrt(3)
    h2 = s2 * math.sqrt(3) / 2
    i = [(cx, cy - h2 * 2 / 3), (cx - s2 / 2, cy + h2 / 3), (cx + s2 / 2, cy + h2 / 3)]
    return poly(*o, close=True) + " " + poly(*i, close=True)


# ---------------------------------------------------------------- batch 2: loads, motors, sources, others
def loads():
    out = {}
    lead = P(line(30, 0, 30, 36), line(30, 84, 30, 120))
    lamp_body = P(circle(30, 60, 24), thin(line(13, 43, 47, 77), line(47, 43, 13, 77)))
    out["lamp"] = {"mainPath1": P(lead, lamp_body), "mainFill1": disc(30, 60, 24)}
    out["lampBlink"] = {"mainPath1": P(lead, lamp_body, thin(poly((57.5, 64), (61, 64), (61, 56), (68, 56), (68, 64), (71.5, 64)))), "mainFill1": disc(30, 60, 24)}
    feed = P(poly((30, 0), (30, 48), (42, 48)), poly((30, 120), (30, 72), (42, 72)))
    # buzzer: half disc with its flat side to the right
    buz = f"M 62,38.5 A 21.5,21.5 0 0 0 62,81.5 Z"
    out["buzzer"] = {"mainPath1": P(feed, buz), "mainFill1": buz}
    # bell: half disc with its flat side on the conductor
    bell = f"M 42,38.5 A 21.5,21.5 0 0 1 42,81.5 Z"
    out["ring"] = {"mainPath1": P(feed, bell), "mainFill1": bell}
    sir = poly((42, 38.5), (66, 60), (42, 81.5), close=True)
    out["siren"] = {"mainPath1": P(feed, sir), "mainFill1": sir}
    return out


def motor_leads(xs, top=True, cx=90, cy=90, r=70):
    parts = []
    for x in xs:
        dy = math.sqrt(max(r * r - (x - cx) ** 2, 0))
        parts.append(line(x, 0, x, cy - dy) if top else line(x, 180, x, cy + dy))
    return P(*parts)


def motors():
    out = {}
    body = circle(90, 90, 70)
    fill = disc(90, 90, 70)
    band = ring_band(90, 90, 66.5, 73.5, 180, 360)
    cw, ccw = arrow_head_down(158, 76), arrow_head_down(22, 76)
    out["motor3ph"] = {"mainPath1": P(motor_leads([30, 90, 150]), body), "fillPath1": fill,
                       "textPath1": machine("M", "3", 90, 88), "strokePath1": band, "pathFill3": cw, "pathFill4": ccw}
    out["motor1ph"] = {"mainPath": P(motor_leads([60, 120]), body), "fillPath1": fill,
                       "textPath1": machine("M", "1", 90, 88)}
    for ref, sub, m1, m2 in (("motorDhalander", "Dahlander", text("1", 90, 157, 38), text("2", 90, 157, 38)),
                             ("motorTwoSpeeds", "Two Speeds", text("1", 90, 157, 38), text("2", 90, 157, 38)),
                             ("motorStarDelta", "Star/Delta", text("Y", 90, 155, 38), triangle_ring(90, 141, 31, 4.6))):
        out[ref] = {"mainPath1": P(motor_leads([30, 90, 150]), motor_leads([30, 90, 150], top=False), body), "fillPath1": fill,
                    "textPath1": P(machine("M", "3", 90, 65, 27), text(sub, 90, 115, 18, weight="SemiBold")),
                    "strokePath1": band, "strokePath2": m1, "strokePath3": m2, "pathFill3": cw, "pathFill4": ccw}
    # DC motor: circle, brushes above and below, 'M' over the DC sign
    dc_band = ring_band(60, 90, 41.5, 48.5, 180, 360)
    brushes = P("M 45,25 H 75 V 47.5 Q 60,43 45,47.5 Z", "M 45,155 H 75 V 132.5 Q 60,137 45,132.5 Z")
    dc_sign = P(rect(49, 99, 22, 3), rect(49, 105.5, 5, 3), rect(57.5, 105.5, 5, 3), rect(66, 105.5, 5, 3))
    out["motorDC"] = {"mainPath1": P(line(60, 0, 60, 25), line(60, 155, 60, 180), circle(60, 90, 45)), "fillPath1": disc(60, 90, 45),
                      "textPath1": P(text("M", 60, 93, 28), dc_sign), "pathFill2": brushes, "strokePath1": dc_band,
                      "pathFill3": arrow_head_down(19.5, 76, 30, 26), "pathFill4": arrow_head_down(100.5, 76, 30, 26)}
    # generator
    gx = [30, 90, 150]
    out["generator3ph"] = {"mainPath1": P(motor_leads(gx), line(210, 0, 210, 20), line(210, 20, 160, 90),
                                          line(60, 180, 60, 90 + math.sqrt(70 ** 2 - 30 ** 2)), line(120, 180, 120, 90 + math.sqrt(70 ** 2 - 30 ** 2)), body),
                           "fillPath1": fill, "textPath1": machine("GS", "3", 90, 88, 28)}
    return out


def source_symbol(x, label):
    return P(line(x, 0, x, 79.5), circle(x, 99.5, 20)), source_label(x, label)


def source_label(x, label):
    if label == "+":
        return P(rect(x - 1.75, 92, 3.5, 15), rect(x - 7.5, 97.75, 15, 3.5))
    if label == "-":
        return rect(x - 7.5, 97.75, 15, 3.5)
    size = 19 if len(label) > 1 else 21
    return text(label, x, 99.5 + size * 0.36, size, weight="Bold")


def sources():
    out = {}
    for ref, lab in (("sourceL1", "L1"), ("sourceL2", "L2"), ("sourceL3", "L3"), ("sourceN", "N"), ("sourcePE", "PE"),
                     ("sourcePlus", "+"), ("sourceNegative", "-")):
        m, t = source_symbol(30, lab)
        out[ref] = {"mainPath": m, "textPath1": t}
    xs3 = {"L1": 150, "L2": 90, "L3": 30}
    out["sourceL1L2L3"] = {"mainPath1": P(*(source_symbol(x, l)[0] for l, x in xs3.items())),
                           "textPath1": source_label(150, "L1"), "textPath2": source_label(90, "L2"), "textPath3": source_label(30, "L3")}
    xs4 = {"N": 210, "L1": 150, "L2": 90, "L3": 30}
    out["sourceL1L2L3N"] = {"mainPath1": P(*(source_symbol(x, l)[0] for l, x in xs4.items())),
                            "textPath1": source_label(210, "N"), "textPath2": source_label(150, "L1"),
                            "textPath3": source_label(90, "L2"), "textPath4": source_label(30, "L3")}
    out["sourceGnd"] = {"mainPath": P(line(30, 0, 30, 84), circle(30, 92, 26), line(13, 84, 47, 84), line(19, 93, 41, 93), line(25, 102, 35, 102))}  # protective earth: the earth sign in a circle
    out["battery"] = {"mainPath1": P(line(30, 0, 30, 52.5), line(2, 52.5, 58, 52.5), line(16, 67.5, 44, 67.5), line(30, 67.5, 30, 120))}
    # AC/DC power supplies: box split by a diagonal, ~ above, = below
    ps = P(*(line(x, 0, x, 42) for x in (15, 75, 135, 195)), *(line(x, 138, x, 180) for x in (15, 75, 135, 195)),
           rect(15, 42, 180, 96), thin(line(15, 138, 195, 42)),
           wave(40, 70, 36, 8, 0).replace(" Z", ""), line(144, 106, 176, 106), *(line(x, 115, x + 7.5, 115) for x in (144, 156.2, 168.5)))
    out["powerSupply"] = {"mainPath1": ps}
    ps2 = P(line(30, 0, 30, 34), line(90, 0, 90, 34), line(30, 86, 30, 120), line(90, 86, 90, 120),
            rect(26, 34, 68, 52), thin(line(26, 86, 94, 34)), wave(33, 48, 22, 5.5, 0).replace(" Z", ""), line(66, 69, 86, 69), *(line(x, 75.5, x + 4.4, 75.5) for x in (66, 73.8, 81.6)))
    out["powerSupply2"] = {"mainPath1": ps2}
    return out


def others():
    out = {}
    out["arrowDestination"] = {"mainPath1": P(line(30, 0, 30, 93.5), poly((30, 93.5), (40, 120), (20, 120), close=True)),
                               "fillPath1": poly((30, 93.5), (40, 120), (20, 120), close=True)}
    out["arrowSource"] = {"mainPath1": P(line(30, 0, 30, 93.5), poly((20, 93.5), (40, 93.5), (30, 120), close=True)),
                          "fillPath1": poly((20, 93.5), (40, 93.5), (30, 120), close=True)}
    out["diode"] = {"mainPath1": P(line(30, 0, 30, 40), line(30, 80, 30, 120), poly((15, 40), (45, 40), (30, 80), close=True), line(15, 80, 45, 80))}
    out["junction2p"] = {"mainPath1": line(30, 0, 30, 120)}
    out["junction2p90"] = {"mainPath1": poly((0, 0), (0, 60), (60, 60))}
    out["junction3p"] = {"mainPath1": P(line(0, 0, 0, 120), line(0, 60, 60, 60)), "mainFill1": disc(0, 60, 7.5)}
    out["junction4p"] = {"mainPath1": P(line(0, 60, 120, 60), line(60, 0, 60, 120)), "mainFill1": disc(60, 60, 7.5)}
    out["junctionPE"] = {"mainPath1": P(line(30, 60, 30, 0), line(10, 0, 50, 0))}
    out["text"] = {"mainPath1": text("Text", 60, 70, 30, weight="SemiBold")}
    return out


def batch2():
    s = {}
    s.update(loads())
    s.update(motors())
    s.update(sources())
    s.update(others())
    return s


# ---------------------------------------------------------------- batch 3: protection devices
def vdashes(x, y1, y2, dash=5.5, gap=3.5):
    a, b = sorted((y1, y2))
    out, y = [], a
    while y + dash < b + 0.01:
        out.append(line(x, y, x, y + dash))
        y += dash + gap
    if b - y > 1.5:
        out.append(line(x, y, x, b))
    return P(*out)


def cross_mark(x, y, r=5):
    """Circuit-breaker function: an x on the fixed contact."""
    return P(line(x - r, y - r, x + r, y + r), line(x + r, y - r, x - r, y + r))


def iso_bar(x, y, r=6):
    """Disconnector function: a short bar across the fixed contact end."""
    return line(x - r, y, x + r, y)


def pole_xs(W, poles, pitch=60):
    first = W / 2 - pitch * (poles - 1) / 2
    return [first + pitch * i for i in range(poles)]


def blade_point(x, closed, y):
    tip = (x - 1.6, FIX - 2) if closed else (x - 15, FIX + 1)
    return blade_x(x, PIV, *tip, y=y)


def fuse_on_blade(x, closed):
    """A fuse body riding on the switch blade (fuse switch-disconnector)."""
    tip = (x - 1.6, FIX - 2) if closed else (x - 15, FIX + 1)
    dx, dy = tip[0] - x, tip[1] - PIV
    L = math.hypot(dx, dy)
    ux, uy = dx / L, dy / L
    nx, ny = -uy, ux
    a, b, w = 0.26 * L, 0.74 * L, 6.5
    c = lambda t, s: (x + ux * t + nx * s, PIV + uy * t + ny * s)
    return poly(c(a, -w), c(b, -w), c(b, w), c(a, w), close=True)


def breaker(W, poles, kind):
    """kind: cb (x), iso (bar + latch handle), fuse_sw (bar + fuse on blade), tm (x + thermal & magnetic), rccb (x + RCD latch)."""
    xs = pole_xs(W, poles)
    out = {}
    for s in (1, 2):
        closed = s == 2
        parts, blades = [], []
        for x in xs:
            c, b = no_contact(x, closed)
            parts.append(c)
            blades.append(b)
            if kind in ("cb", "tm"):
                parts.append(cross_mark(x, FIX))
            if kind in ("iso", "fuse_sw"):
                parts.append(iso_bar(x, FIX))
            if kind == "fuse_sw":
                parts.append(fuse_on_blade(x, closed))
            if kind == "tm":
                b1, b2 = blade_point(x, closed, 50), blade_point(x, closed, 68)
                # thermal release (step) and electromagnetic release (arc), EN 60617-02-08-01 and -02
                parts.append(thin(poly((b1 - 1, 51), (b1 - 6, 51), (b1 - 6, 44), (b1 - 14, 44), (b1 - 14, 51), (b1 - 19, 51))))
                parts.append(thin(line(b2 - 1, 70, b2 - 6, 70), arc(b2 - 6, 70, b2 - 14, 70, 4.2, 0), line(b2 - 14, 70, b2 - 19, 70)))
            if kind == "rccb":  # switch-disconnector: an RCCB does not trip on overcurrent
                parts.append(P(iso_bar(x, FIX), circle(x, FIX + 4.5, 4.5)))
        if kind == "rccb":
            # the summation current transformer round all conductors trips the switch
            cx, rx = W / 2, (xs[-1] - xs[0]) / 2 + 15
            parts.append(ellipse(cx, 91, rx, 5.5))
            left = cx - rx - 9
            parts.append(thin(dashes(left, cx - rx, 91), vdashes(left, OP_Y, 91), dashes(left, blades[0] - 1.2, OP_Y)))
        if kind == "iso":
            parts.append(op_latch(blades[0], 30))
        if poles > 1:
            parts.append(thin(dashes(blades[0] + 1.2, blades[-1] - 1.2, OP_Y)))
        out[f"mainPath{s}"] = P(*parts)
    return out


def fuses(W, poles):
    xs = pole_xs(W, poles)
    d = P(*(P(line(x, 0, x, 120), rect(x - 6.5, 44, 13, 32)) for x in xs))
    return {"mainPath1": d, "mainPath2": d}


def overload(W, poles):
    xs = pole_xs(W, poles)
    left, right = xs[0] - 22 if poles > 1 else xs[0] - 20, xs[-1] + 22 if poles > 1 else xs[-1] + 20
    box = rect(left, 44, right - left, 32)
    steps = P(*(poly((x, 0), (x, 52), (x + 12, 52), (x + 12, 68), (x, 68), (x, 120)) for x in xs))
    return {"mainPath1": P(steps, thin(box)), "mainFill1": box}


def i_greater(x, y):
    """'I>' (overcurrent release) drawn with strokes, centred on x, middle at y."""
    return thin(line(x - 10, y - 9, x - 10, y + 9), line(x - 14, y - 9, x - 6, y - 9), line(x - 14, y + 9, x - 6, y + 9),
             poly((x + 1, y - 8), (x + 14, y), (x + 1, y + 8)))


def handle_box(x, y, r=15):
    """Manual operator of a motor breaker: square with a cross, and a push stem to the left."""
    return thin(rect(x - r, y - r, 2 * r, 2 * r), line(x, y - r, x, y + r), line(x - r, y, x + r, y))


def motor_breaker(W, poles, rcbo=False):
    xs = pole_xs(W, poles)
    H = 240
    out = {}
    hx = xs[0] - 66
    for s in (1, 2):
        closed = s == 2
        parts, blades = [], []
        for x in xs:
            tip = (x - 1.6, FIX - 2) if closed else (x - 15, FIX + 1)
            parts += [line(x, 0, x, FIX), line(x, PIV, *tip), cross_mark(x, FIX)]
            blades.append(blade_x(x, PIV, *tip))
        parts.append(handle_box(hx, OP_Y))
        parts.append(thin(line(hx - 32, OP_Y - 7, hx - 32, OP_Y + 7), dashes(hx - 32, hx - 15, OP_Y),
                          dashes(hx + 15, blades[-1] - 1.2, OP_Y)))
        if rcbo:
            cx, rx = (xs[0] + xs[-1]) / 2, (xs[-1] - xs[0]) / 2 + 40
            parts += [line(x, PIV, x, H) for x in xs]
            parts.append(ellipse(cx, 156, rx - 8, 29))
            parts.append(thin(vdashes(hx, OP_Y + 15, 156), dashes(hx, cx - rx + 7, 156)))
        else:
            left, right = xs[0] - 40, xs[-1] + 40
            top, mid, bot = 126, 154, 188
            parts.append(thin(rect(left, top, right - left, bot - top), line(left, mid, right, mid)))
            for x in xs:
                parts += [line(x, PIV, x, top), poly((x, top), (x, top + 7), (x + 14, top + 7), (x + 14, top + 18), (x, top + 18), (x, mid)), line(x, bot, x, H)]
                parts.append(i_greater(x, 171))
            parts.append(thin(vdashes(hx, OP_Y + 15, 171), dashes(hx, left - 1, 140), dashes(hx, left - 1, 171)))
        out[f"mainPath{s}"] = P(*parts)
    return out


def batch3():
    s = {}
    for p, W in ((1, 120), (2, 120), (3, 180), (4, 240)):
        s[f"breaker{p}p"] = breaker(W, p, "cb")
        s[f"tmBreaker{p}p"] = breaker(W, p, "tm")
        s[f"isolator{p}p"] = breaker(W, p, "iso")
        s[f"fuse{p}p"] = fuses({1: 60}.get(p, W), p)
    for name, W, p in (("fuseSwitch1p", 120, 1), ("fuseSwitch2p", 120, 2), ("fuseSwitch3p", 180, 3), ("fuseSwitch4p", 240, 4)):
        s[name] = breaker(W, p, "fuse_sw")
    # 1P+N and 3P+N: fuse on the phase poles, plain disconnector on N (last pole)
    for name, W, p in (("fuseSwitch1pn", 120, 2), ("fuseSwitch3pn", 240, 4)):
        full, plain = breaker(W, p, "fuse_sw"), breaker(W, p - 1, "fuse_sw")
        s[name] = fuse_n(W, p)
    s["rccbBreaker2p"] = breaker(120, 2, "rccb")
    s["rccbBreaker4p"] = breaker(240, 4, "rccb")
    for p, W in ((1, 120), (2, 180), (3, 240), (4, 300)):
        s[f"motorBreaker{p}p"] = motor_breaker(W, p)
    s["rcboBreaker2p"] = motor_breaker(180, 2, rcbo=True)
    s["rcboBreaker4p"] = motor_breaker(300, 4, rcbo=True)
    for p, W in ((1, 60), (2, 120), (3, 180)):
        s[f"overload{p}p"] = overload(W, p)
    # phase-failure relay (EN 60617-07-17-12): "m < 3", fewer than three phases present
    m = P(line(60, 76, 60, 60), "M 60,66 A 6,6 0 0 1 72,66 L 72,76 M 72,66 A 6,6 0 0 1 84,66 L 84,76")
    lt = poly((103, 57), (91, 66), (103, 75))
    three = "M 110,58 A 5.6,5 0 1 1 115,66 M 115,66 A 6,5.4 0 1 1 109.5,74"
    box = rect(8, 38, 164, 56)
    s["phaseFailure"] = {"mainPath1": P(line(30, 0, 30, 38), line(90, 0, 90, 38), line(150, 0, 150, 38), box, m, lt, three), "fillPath1": box}
    return s


def fuse_n(W, poles):
    xs = pole_xs(W, poles)
    out = {}
    for s in (1, 2):
        closed = s == 2
        parts, blades = [], []
        for i, x in enumerate(xs):
            c, b = no_contact(x, closed)
            parts += [c, iso_bar(x, FIX)]
            if i < poles - 1:
                parts.append(fuse_on_blade(x, closed))
            blades.append(b)
        parts.append(thin(dashes(blades[0] + 1.2, blades[-1] - 1.2, OP_Y)))
        out[f"mainPath{s}"] = P(*parts)
    return out


BATCHES = [batch1, batch2, batch3]


def build():
    ref = json.loads(REF.read_text(encoding="utf-8"))
    drawn = {}
    for b in BATCHES:
        drawn.update(b())
    missing = []
    for name, shapes in drawn.items():
        if name not in ref:
            missing.append(f"unknown symbol {name}")
            continue
        used = {p["id"] for fs in ref[name]["frames"] for f in fs["frames"] for p in f["paths"]} & set(ref[name]["shapes"])
        for sid in used - set(shapes):
            missing.append(f"{name}: {sid} not drawn")
        for sid in set(shapes) - set(ref[name]["shapes"]):
            missing.append(f"{name}: {sid} is not a shape id")
    return drawn, missing


def shape_data(d):
    main, fine = split_weights(d)
    return {"tag": "path", "attrs": {"d": main}, "styles": {}, **({"fine": fine} if fine else {})}


def bake(drawn):
    """Replace every drawing in the symbol data with the line work above.
    Terminals (nodes), states (frames) and symbol info are kept as they are."""
    ref = json.loads(REF.read_text(encoding="utf-8"))
    for name, data in ref.items():
        if name not in drawn:
            raise SystemExit(f"{name} has no drawing")
        data["shapes"] = {sid: shape_data(d) for sid, d in drawn[name].items()}
    body = json.dumps(ref, ensure_ascii=False, separators=(",", ":"))
    REF.write_text(body, encoding="utf-8")
    (ROOT / "dist" / "reference-symbols.js").write_text("export const referenceSymbols=" + body + ";\n", encoding="utf-8")
    print("baked", len(ref), "symbols")


if __name__ == "__main__":
    drawn, missing = build()
    print(len(drawn), "symbols drawn")
    for m in missing:
        print(" !", m)
    out = {name: {sid: shape_data(d) for sid, d in shapes.items()} for name, shapes in drawn.items()}
    (ROOT / "dist" / "_new-shapes.json").write_text(json.dumps(out), encoding="utf-8")
    if missing:
        raise SystemExit("not baked: drawings missing")
    if "--bake" in sys.argv:
        bake(drawn)
