---
name: macloud-ui
description: Design and build clean, dense, light product interfaces - admin panels, dashboards, overview pages, list and table pages, forms, settings, dialogs, internal tools. Use whenever the user asks for a page, screen, back office, dashboard, table, form or modal, or says a UI looks ugly, messy, cramped, generic or "AI-made" and wants it better, even if they never say "design". 做界面、做后台、管理系统、数据看板、列表页、表单、弹窗、设置页，或嫌页面丑、乱、不高级、AI 味重时用。
license: MIT
metadata:
  author: MaCloud (macloudgo.com)
  note: Unofficial community skill, not affiliated with Anthropic
---

# macloud-ui

The look in one line: **white panels resting on a light gray floor, black text, one blue mark that says "you are here" and "this is now".** It should feel like a well-made instrument: quiet, exact, quick to read.

People use these screens many times a day. Judge every choice by one question: does it make the next action faster to find?

## 1. Before writing any code

Answer these for yourself, in one line each:

1. Who opens this page, and how often?
2. What is the one question they come with? That answer gets the largest type.
3. What do they do most? That action must be visible without hovering or opening anything.
4. What needs somebody to act today? Only that gets color.

Then look at the project. **If it already has a component library or tokens (shadcn, MUI, Ant, Tailwind, its own), use those components** and carry over the values and rules from this skill. Never install a second system beside the first. If the brand has its own accent color, it replaces the blue and keeps the blue's narrow job.

If there is nothing yet, use the kit in `assets/`:

- `kit.css` (tokens and components) and `kit.js` (sliding selection, dialogs, menus, toast, line chart). No dependencies, no web fonts.
- Copy them unchanged. For a single-file page, inline both in `<style>` and `<script>`; use a shell command to paste them if you have one. You may leave out blocks the page does not use.
- Read `references/kit.md` for the markup. Open `examples/list.html` or `examples/overview.html` for a finished page. They show the level of finish, not a layout to copy: let the answers above decide what goes where.

## 2. Pick the page type

| Type | Order from top to bottom | Must hold |
|---|---|---|
| Overview | title and range → the one big number with its trend → 2 to 4 supporting numbers → things to handle → latest items | All of it visible at 1440×800 without scrolling |
| List | title and one main button → filters and search in one row → one table → pager | Filters, table head and pager stay put; only rows scroll |
| Detail | name, state, actions → key facts → tabs | One tab shows one thing. No second table stacked below |
| Settings | groups side by side, one row per setting: name left, control right | Save sits where it is always visible |
| New / edit / confirm | centered dialog over the page | See section 5 |

Layouts and sizes: `references/pages.md`.

## 3. Look

**Color**
- Floor `#F1F1F3`, panels white, text `#141416`, secondary `#48484D`, helper `#65656B`. The grays carry no blue tint.
- The blue `#2563EB` appears in four places only: the pointer in the sidebar, the last point of a line, the focus ring, the border of the field being edited. Never on buttons, links, icons or selected tabs.
- Green, amber and red mean fine, needs attention, broken. A fine state is a small dot with gray text; only a state someone must handle gets a tint.
- Light only, unless the user asks for dark.

**Type**
- System font. Two weights: 400 and 500. Never 600 or 700.
- Sizes: 12 helper and table head, 13 interface, 14 panel title, 18 page title, 24 numbers, 40 the one big number. Nothing below 12.
- Rank by size and gray level before weight. Every number uses `tabular-nums`; amounts align right.

**Shape and space**
- Radius grows with size: tag 6, button and field 8, panel and menu 12, dialog 16.
- Steps of 4. Panel gap 12 to 14, panel padding 16. Toolbar controls 32 high, form fields 36, table rows 42.
- Panels get a hairline and a barely visible shadow. A real shadow is only for things that float: menu, dialog, toast.
- Never put a card inside a card. Lines separate rows, not decoration.

## 4. Choosing components

| Need | Use | Not |
|---|---|---|
| The main action | One solid black button per screen, top right | Two solid buttons; a colored one |
| Other actions | White button with a hairline, or text only | More solid buttons |
| Actions on a row | The most used one as plain text, the rest under "More" | Three buttons in every row |
| 2 to 5 views or filters | Segments, with counts | Dropdown |
| 6 or more choices | Select; searchable above 10 | A wall of chips |
| On / off | Switch, applies at once | Checkbox plus Save |
| Two related values | One cell with two lines | Two columns |
| Trend | Line with a scale, labels and a marked last point | Donut, gauge, gradient area |
| Saved, copied | A tick inside the button that was pressed | A toast for every save |
| Deleted | Toast with Undo when it can be undone; confirm dialog when it cannot | Both |
| Failed | Say what happened and what to do, next to where it happened | "Something went wrong" |
| Nothing to show | One line and the button that fixes it | Illustration and a paragraph |

Icons: thin line, 16px, stroke 1.5, `currentColor`, from the library the project already has. No emoji as icons. A button that is only an icon needs an `aria-label`.

## 5. Dialogs

- New, edit and confirm open **centered on the page**. No side sheets, no jump to another page: the user keeps their place in the list.
- One layer at a time. The only thing allowed on top of a dialog is a question about that dialog.
- Width by content: confirm 420, short form 560, many fields 720 in two columns. Max height 85vh; head and foot stay, the middle scrolls.
- Foot: Cancel, then the main button at the far right. Delete goes far left. The button says what it does ("Create order"), not "OK".
- Fill in what can be known: today's date, the usual state, the last choice. Never ask for something the system can work out, such as IDs.
- If the form was touched, Esc, the backdrop and Cancel ask before throwing it away. After saving, return to the same filter and scroll position.
- Destructive confirm: the title names the thing ("Delete order A-1042?"), one line says what is lost, the button is red.

## 6. Motion

Every movement must answer "what just changed?". If it does not, remove it.

- Only `transform` and `opacity`. Ease-out `cubic-bezier(.22, 1, .36, 1)`. No bounce on containers.
- Hover 120ms · press 80 to 140ms (scale .97) · menu 120ms, growing from its button · selected block slides 180ms · page blocks rise 6px in 180ms, 40ms apart, once per visit · dialog 220ms in, 150ms out · chart drawn once, 600ms.
- Things that open and close use `transition`, not `@keyframes`, so they can turn back half way.
- Actions made from the keyboard happen at once. `prefers-reduced-motion` turns everything off.
- Nothing loops, except a real "loading" sign. Details: `references/motion.md`.

## 7. Words

- Headings, numbers and buttons explain themselves. Delete subtitles that repeat the title, slogans, "click here to…", and captions under charts. Keep prices, units, dates, legal text.
- Write in the user's language, in the words their staff use. No internal codes on screen.
- Sample data must be believable: real-looking names, uneven amounts, a few edge cases (long name, zero, overdue). Phone numbers, emails and card numbers must be ones that cannot belong to a real person (`000-0000-1357`, `name@example.com`). In a real product show "—" when there is no data; never invent a number, a customer or a rating.

## 8. What gives away a careless page

Purple or blue gradients, glow, glassmorphism, a row of identical cards with colored icon squares, every status as a colored pill, bold everywhere, emoji in headings, a welcome banner, 24px padding around three words, a hover lift on things that cannot be clicked, a "+12.5%" that nobody can check.

## 9. Finish

Go through `references/checklist.md` and fix what fails before you say it is done. If you can open the page in a browser, look at it at 1440×800 and 1280×720 and paste `assets/check.js` in the console: it reports sideways scrolling, small text, low contrast, a second solid button, unnamed controls and controls cut off by their box. Every control you drew must work; remove the ones that do not.
