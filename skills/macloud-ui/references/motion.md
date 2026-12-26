# Motion

Budget: something people do hundreds of times a day gets at most 180ms. Anything they wait for gets at most 300ms. Only the first opening of an overview may take 700ms in total.

| What changed | Movement | Time |
|---|---|---|
| Arrived on another page | Blocks rise 6px and fade in, 40ms apart. Not again after filtering, paging or saving | 180ms |
| Another menu item, tab or segment | The selected block slides from the old one to the new one | 180ms |
| Pressed a button | Scales to .97 | 80 to 140ms |
| Opened a menu | Grows from .96 out of the corner nearest its button | 120ms |
| Opened / closed a dialog | 6px and .98 → 1 with fade; back the same way | 220 / 150ms |
| Turned a switch | The knob crosses over | 160ms |
| Saved or copied | The label becomes a tick, the button keeps its width | 220ms, stays 1.2s |
| Wrong input | The field shakes 4px, once | 240ms |
| Chart appeared | Revealed left to right, then the last point pops in | 600ms, others 280ms |
| New range on a chart | Old line changes into the new line, no blank frame | 280ms |
| Hovering a chart | Hairline, dot and value follow the pointer | 140ms |
| Table row hover | Background only, no transition (thousands of rows stay fast) | 0 |

Rules
- One component, one movement. A switch crosses, a tab slides, a menu grows. Do not stack two on one element.
- Exits are shorter than entrances.
- At most one thing on screen moves by itself, and only while it means "working".
- Interrupted half way, a movement continues from where it is. Use `transition` or the Web Animations API with the current position.
- Hover effects that move things go inside `@media (hover: hover)`. Focus must be visible without them.
- Do not animate `width`, `height`, `top`, `box-shadow` or `filter`.
- Numbers may roll to their value once on an overview. Keep the true value in the DOM for copying and screen readers.
