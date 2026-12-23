# Design: biển hiệu vẽ tay

Hand-painted Vietnamese eatery signs. Tokens live in `src/App.css`; this file records the rules behind them.

- **Bands, not cards.** Each section is a full-width block of paint: wheel green, fridge yellow, type white, filters blue. A band sets its own roles (`--ground`, `--text`, `--head`, `--chip`, `--on`, `--focus`); components only use the roles.
- **Paint:** green `#0a7a50`, yellow `#ffd400`, red `#c81d12`, blue `#0c3f8f`, white, ink `#14233f`. The dark theme repaints the bands in night tones; yellow stays the accent.
- **Type:** Bungee for headings, dish names, step numbers and "Quay" only; Be Vietnam Pro for everything else. Bungee needs line-height 1.4, or stacked Vietnamese accents touch the line above.
- **Photos lead.** The wheel shows the 12 dish photos; the result opens with a full-width photo and the name on a red board. Dish names sit under the wheel photos and show when a photo is loading, broken or offline.
- **Shape:** corners 4px on controls, none on bands. No shadows except the painted one behind the title.
- **Motion:** the spin, and the result unrolling. Both are off with reduced motion.
