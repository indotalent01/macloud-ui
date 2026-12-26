# Kit markup

Classes start with `mu-`. Load `kit.css`, then `kit.js` at the end of `<body>`.

**Frame**
```html
<div class="mu-app">
  <aside class="mu-side">
    <div class="mu-brand">…logo and name…</div>
    <nav class="mu-nav" aria-label="Main">
      <a href="#" aria-current="page"><svg class="mu-i" viewBox="0 0 16 16">…</svg>Orders</a>
      <h3>Group</h3> <a href="#">…</a>
    </nav>
    <div class="mu-who"><span class="mu-face">L</span>Lin Yue</div>
  </aside>
  <main class="mu-main">
    <div class="mu-head"><h1>Orders</h1><button class="mu-btn main end">New order</button></div>
    …panels…
  </main>
</div>
```
Changing the menu item in script: move `aria-current`, then `MU.slide(nav, link)`.

**List page**: the panel takes the rest of the height and only the rows scroll.
```html
<section class="mu-panel mu-fill">
  <div class="mu-bar">
    <div class="mu-seg"><button data-v="all" aria-pressed="true">All <small>32</small></button><button data-v="new" aria-pressed="false">New <small>5</small></button></div>
    <label class="mu-find end"><svg class="mu-i">…</svg><input type="search" placeholder="Order, customer" aria-label="Search"></label>
  </div>
  <div class="mu-scroll"><table class="mu-table">
    <thead><tr><th>Order</th><th>Customer</th><th class="n">Amount</th><th>State</th><th><span class="sr" hidden>Actions</span></th></tr></thead>
    <tbody><tr>
      <td class="key">A-1042</td>
      <td><div class="mu-two"><span>Lin Yue</span><small>lin@example.com</small></div></td>
      <td class="n">$128.00</td>
      <td><span class="mu-tag ok">Shipped</span></td>
      <td><div class="mu-acts"><button class="mu-btn bare sm">Edit</button><button class="mu-btn bare sm ico" aria-label="More">…</button></div></td>
    </tr></tbody>
  </table></div>
  <div class="mu-foot">32 orders <button class="mu-btn sm end">Previous</button><button class="mu-btn sm">Next</button></div>
</section>
```
`seg.addEventListener('pick', e => filter(e.detail))`. If you redraw the counts, change the text in place and keep the buttons.

**States**: `.mu-tag` gray dot, `.ok` green dot, `.warn` and `.bad` get a tint. Use the last two only for rows somebody must handle.

**Numbers**: `.mu-panel.mu-stat` holding `<span>` label, `<b>` value (`b.xl` for the one big number), `<em>` basis. Wrap a row of them in `.mu-stats`.

**Panel**: `.mu-panel` with `.mu-cap > h2` as its head. `.mu-list > li` for short lists.

**Dialog**
```html
<dialog class="mu-dlg" id="edit" style="--w: 560px" aria-labelledby="edit-t"
        data-dirty="Changes are not saved" data-keep="Keep editing" data-drop="Discard">
  <form method="dialog" novalidate>
    <header><h2 id="edit-t">New order</h2><button type="button" class="mu-btn bare ico" data-close aria-label="Close">…</button></header>
    <div class="body mu-form">
      <label class="mu-field"><span>Quantity</span><input class="mu-in" type="number" name="qty" value="1"></label>
      <label class="mu-field wide"><span>Note</span><textarea class="mu-in" rows="3"></textarea></label>
    </div>
    <footer><button type="button" class="mu-btn end" data-close>Cancel</button><button class="mu-btn main">Create order</button></footer>
  </form>
</dialog>
```
Open with `MU.open(dialog)` after filling the fields. It handles focus, Esc, the backdrop and the unsaved question. On submit call `preventDefault()`, validate, then `dialog.close()`. Errors: `aria-invalid="true"` on the field and an `<em>` after it. Translate the three `data-` texts. Do not name a field `item`, `length` or `namedItem`: `form.elements` already uses those names.

**Others**
- `MU.menu(button, [['Copy number', fn], null, ['Delete', fn, 'bad']])`: `null` draws a line.
- `MU.toast('Order A-1042 deleted', 'Undo', restore)`.
- `MU.done(button)`: tick inside a button whose label is in a `<span>`.
- `MU.line(box, [{ x: 'Dec 1', y: 1200 }], v => '$' + v)`: give the box a height or `flex: 1`, and an `aria-label` with the takeaway.
- `.mu-switch` on a checkbox, `select.mu-in`, `.mu-empty`, `.mu-skel`.
- Buttons: `.mu-btn` plus `main`, `bad`, `bare`, `sm`, `ico`.
