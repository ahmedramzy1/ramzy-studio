# The editor reads the design system of its host

## Scope

- Ahmed, 27 December 2026: Ramz works on everything inside the ecosystem. The embedded editor is one of those screens. Published showcases keep the look of their own project and are not touched.
- This repository is public and Ramz is private. Only the names of its variables (`--ion-*`) appear here, each with the value the editor already had. No Ramz code or package is added.

## Changes

- `v8-media-tokens.ts`: `ion(name, fallback)` reads a value of the host first. The colours, typefaces and shadows of `dsTheme` use it.
- `portfolio-theme.ts`: Mantine's body, text, borders, primary colour, fonts, shadows and the palette shades that screens ask for by number follow the same names.
- `ramz.css`: menus, bars, buttons, fields, tooltips, dialogs and the history window take the shapes of the host.
- The history window's hand-made buttons and list use shared classes instead of inline styles.
- Colours an author chooses (text, highlight, table cells, status) are unchanged. Saved documents are unchanged.

A new version of the design system therefore reaches the editor without a new runtime.

## For the host

Set the `--ion-*` variables on the root element, because menus open on the body. Without them the editor keeps its earlier colours. Shapes fall back to 8 px.

## Known gaps

- The words of the menus are in English only.
- The menus are still Mantine's. They take the values and shapes of Ramz and are not Ramz parts.
