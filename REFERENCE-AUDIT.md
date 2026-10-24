# Reference and verification record

Reference package: `12954MordiaStudio.Simurelay`, version `3.0.9.0`, x64, inspected 24 October 2026.

The installed package contains 120 SVG resources with electrical metadata. Five app/logo or placeholder resources (`icon`, `icon_1024`, `icon 1024`, `breaker`, `motor`) are excluded. All remaining 115 electrical resources are represented as primary library entries. Four roller/sensor resources contain six variant groups each, selectable in properties under Switches. Twenty former standalone variant IDs remain loadable for saved-file compatibility, but are not counted as additional primary devices.

The parser retains:

- Authored vector path/shape geometry and transforms.
- Authored stroke widths, line caps, joins, opacity and fill rules.
- Declared dimensions and every terminal coordinate, ID and label, with a uniform 2/3 scale in the editor.
- Per-state frame path references and contact enable-frame tables.
- Alternative sensor and auxiliary contact frames.

The reference renderer excludes editor metadata, scripts and app logos. The application uses its own document format, rendering, interactions and simulation implementation. Metadata fields about the source app's paid tiers do not gate RelayLab features.

`tests/reference.test.mjs` checks resource coverage, all terminal positions and labels, path preservation for every available frame, and representative electrical behavior. Some source SVG files reference missing paths (for example unused alternate source frames); these omissions are present in the source reference data and are skipped. The gallery excludes entirely empty frames.

Browser checks performed during development: desktop and phone-size layouts, native-symbol Start/Stop latching, release of momentary buttons, stopping the circuit, and direct wire-segment dragging with electrical endpoints retained. Final additional checks are recorded in the conversation. Automated checks are not a claim of complete functional equivalence to Simurelay.

## Direct native comparison, 24 October 2026

1. Opened the installed Simurelay window and checked the category menu: All, Sources, Others, Coils, Auxiliaries, Switches, Loads, Contactors, Protections, Motors. The web uses this order.
2. Compared the Sources, Motors, Auxiliaries and Switches palettes. Corrected primary-device ordering; the six Motors and twenty Switches entries are represented without counting sensor variants as separate primary tiles.
3. Created a scratch battery/DC motor circuit in the native app. Positive to X1 and negative to X2 produced native frame 1, a left/down arrow (CCW). Stopped the native simulation after observing it. Screenshot: `../output/simurelay-dc-positive-reference.png`.
4. Corrected the web DC direction text to match that observation. Tested both web polarities using the new reversal example. Reverse polarity was checked against original frame 2 data, not run live in the native app.
5. Gave motor arrows black borders and white underlays, preserved native per-part colors, and added upright CW/CCW labels. This contrast improvement is an intentional visual enhancement requested by the user.
6. Tested web motor rotation at 0, 90, 180 and 270 degrees. Arrowheads and arcs share the native centered pivot. Variant terminal tooltips now follow the selected node group.
7. All 38 automated checks passed, including frame geometry, terminal metadata, contact behavior, motor direction, arrow contrast and wire routing. Browser checks reported no console errors.

This is not a pixel-by-pixel comparison of every symbol or an exhaustive native behavior audit. Known differences needing further comparison: original project-file compatibility, source-app-specific parameter semantics and transition timing, protection trip physics, detailed fault behavior for all motor configurations, precise visual placement of all rotated annotations, and validation on physical mobile/tablet devices.

## Arrow appearance revision

The user supplied a closer reference and requested the original solid red arc and triangular head. Removed the added black outline and white halo, kept authored arrow geometry, selected direction frames and shared rotation pivots, and used pure red fill. Motor body colors remain the selected component colors.

## Classroom audit

See `CLASSROOM-CHECK.md` for the 24 October 2026 final audit. Native Start/Stop latching and release, three-phase rotation with individual labelled phase sources, reversal by exchanging two phases, and missing-phase behavior were observed live. Added nine automated checks, for 47 passing total, including 250 contact-position cases for 53 switch/button/protection resources. Fixed the native `flash` timer mapping and floating-point flasher boundary behavior. The record explicitly separates native observations, browser checks, metadata-based checks, and unverified areas.
