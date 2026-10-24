# Reference and verification record

Reference package: `12954MordiaStudio.Simurelay`, version `3.0.9.0`, x64, inspected 24 October 2026.

The installed package contains 120 SVG resources with electrical metadata. Five app/logo or placeholder resources (`icon`, `icon_1024`, `icon 1024`, `breaker`, `motor`) are excluded. All remaining 115 electrical resources are represented in the web library. Four roller/sensor resources contain six variant groups each; exposing the additional five groups creates 20 extra visible entries, for 135 total.

The parser retains:

- Authored vector path/shape geometry and transforms.
- Authored stroke widths, line caps, joins, opacity and fill rules.
- Declared dimensions and every terminal coordinate, ID and label, with a uniform 2/3 scale in the editor.
- Per-state frame path references and contact enable-frame tables.
- Alternative sensor and auxiliary contact frames.

The reference renderer excludes editor metadata, scripts and app logos. The application uses its own document format, rendering, interactions and simulation implementation. Metadata fields about the source app's paid tiers do not gate RelayLab features.

`tests/reference.test.mjs` checks resource coverage, all terminal positions and labels, path preservation for every available frame, and representative electrical behavior. Some source SVG files reference missing paths (for example unused alternate source frames); these omissions are present in the source reference data and are skipped. The gallery excludes entirely empty frames.

Browser checks performed during development: desktop and phone-size layouts, native-symbol Start/Stop latching, release of momentary buttons, stopping the circuit, and direct wire-segment dragging with electrical endpoints retained. Final additional checks are recorded in the conversation. Automated checks are not a claim of complete functional equivalence to Simurelay.

Known differences needing further comparison: original project-file compatibility, source-app-specific parameter semantics and transition timing, protection trip physics, detailed fault behavior for all motor configurations, precise visual placement of all rotated annotations, and validation on physical mobile/tablet devices.
