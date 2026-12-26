# Page layouts

Sizes are for desktop, 1280 wide and up. Below 900px let the grid fall to one column; do not design a separate phone page unless asked.

## Frame

Sidebar 224, content fills the rest with 20 to 24 of padding. Sidebar and floor share one color, so the white panels are the only things that stand out. The selected menu item is a white block; the blue pointer sits on the scale at the sidebar's right edge. Menu: 5 to 9 entries, grouped only above 7. Put the account at the bottom.

## Overview

```
Title                                   7 days  30 days  90 days
┌───────────────────────────────────────┬──────────────────────┐
│ Revenue this month                    │ To handle          4 │
│ $48,210          vs. last month       │ · who / what / when  │
│ line, 30 points, last one marked      │   one action each    │
├────────────┬────────────┬─────────────┤                      │
│ number     │ number     │ number      │                      │
├────────────┴────────────┴─────────────┴──────────────────────┤
│ Latest payments: 4 to 6 rows, link to the full list          │
└──────────────────────────────────────────────────────────────┘
```

- Columns about 1.9 to 1. Make the grid fill the height: `grid-template-rows: minmax(0, 1fr) auto auto`, chart takes what is left.
- One number is 40px, the others 24px. Four equal cards in a row means nobody decided what matters.
- "To handle" lists a person or thing, the reason and one action. Most urgent first. Empty is good news: say so in one line.
- A change is written with its basis: "$3,120 more than November", not only "+7%".

## List

- One row above the table: segments with counts on the left, search (240 wide) and rare filters on the right.
- Columns: the thing people look for comes first in black, 500. Dates, codes and groups are gray. Amounts right. The last column holds actions and has no heading.
- Merge until the table fits at 1280: customer over email, product over quantity. Never scroll sideways; hide the least used column first.
- 42px rows. Sticky head. 20 to 50 rows per page, with the total in the foot.
- Filtering keeps the page, search words and scroll where they were. When nothing matches, name the filter and offer to clear it.
- Checkboxes only when there is a real bulk action.

## Detail

Name, state and at most three actions in the first row. Then 3 to 5 key facts in one line. Then tabs. Related records open in a dialog or their own page, not in a table nested in a table.

## Form

Labels above fields, 13px. Two columns when both fields are short; long text spans both. Group with a gap, not a box. Mark the optional ones, not the required ones. Validate when leaving a field, and clear the error as soon as it is fixed. The error says how to fix it: "Enter a quantity of at least 1".

## Settings

Two columns of panels. Each row 44px or more: name on the left, control on the right. Switches apply at once; a group of text fields has its own Save button. Dangerous actions sit last, in plain text with a red label.
