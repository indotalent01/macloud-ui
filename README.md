# macloud-ui

[English](#english)

让 Claude 做出来的后台、看板、列表和表单干净、整齐、好用。这是 MaCloud 自己做产品时用的界面设计方法，写成了一个 skill。

![装之前和装之后](docs/compare-overview.png)

## 安装

在终端里跑这一行：

```bash
claude plugin install macloud-ui --marketplace indotalent01/macloud-ui
```

需要 Claude Code 2.1.292 或更新，先跑 `claude update` 可以升级。装好后新开一个会话。

<details>
<summary>别的装法</summary>

在 Claude Code 里面装：

```
/plugin install macloud-ui --marketplace indotalent01/macloud-ui
```

Codex、Cursor 等支持 skill 的工具，用社区的 `skills` 命令（需要 Node.js 22.20 或更新）：

```bash
npx skills add indotalent01/macloud-ui
```

手动装：把 `skills/macloud-ui` 整个文件夹放进 `~/.claude/skills/`。

</details>

## 怎么用

照平常那样说就行，它会自己用上：

> 做一个订单管理页面，能筛选、搜索、新增和修改

> 这个后台太乱了，帮我改好看点

想点名用它，输入 `/macloud-ui:macloud-ui`。

项目里已经有 shadcn、Ant Design、MUI 这类组件库时，它用你现有的组件，只带来取舍和尺寸，不会另装一套。

## 里面有什么

| 文件 | 内容 |
|---|---|
| [`SKILL.md`](skills/macloud-ui/SKILL.md) | 主要规矩：先想什么、颜色、字、间距、组件怎么选、弹窗、动效、文字 |
| [`references/`](skills/macloud-ui/references) | 页面怎么摆、动效时间表、组件写法、交付前检查清单 |
| [`assets/`](skills/macloud-ui/assets) | 一份 CSS、一份 JS，没有依赖；`check.js` 能自动查出常见毛病 |
| [`examples/`](skills/macloud-ui/examples) | 两个做好的页面，下载后双击就能打开 |

![订单列表，装之前和装之后](docs/compare-orders.png)

## 对比图怎么来的

同一句需求、同一个模型（Claude Sonnet 5.6），在空文件夹里各做一遍，只差装没装这个 skill。样子没有手改，只把假数据里随机生成的手机号换成了不存在的号码。Claude Opus 5.6 自己的底子更好，两边差别会小一些。需求原文和两边的网页都在 [`docs/compare`](docs/compare)。

## 适合什么

适合每天要用的产品界面：管理后台、数据看板、内部工具。宣传页、海报不是它的强项。默认只做浅色和电脑宽度。

## 说明

- 由 [MaCloud](https://macloudgo.com/ui) 制作，非官方，和 Anthropic 没有关系。
- 轻界面的思路受 [shadcn/ui](https://ui.shadcn.com) 和 [Open WebUI](https://openwebui.com) 启发，代码全部自己写，没有拷贝它们的源码、图标或素材。
- 许可证：[MIT](LICENSE)，可以商用。

---

## English

Makes the admin panels, dashboards, lists and forms Claude builds clean, orderly and quick to use. It is the UI method MaCloud uses for its own products, written as a skill.

### Install

```bash
claude plugin install macloud-ui --marketplace indotalent01/macloud-ui
```

Needs Claude Code 2.1.292 or later (`claude update`). Start a new session afterwards.

Other ways:

- Inside Claude Code: `/plugin install macloud-ui --marketplace indotalent01/macloud-ui`
- Codex, Cursor and other tools that read skills, with the community `skills` command (Node.js 22.20 or later): `npx skills add indotalent01/macloud-ui`
- By hand: copy the folder `skills/macloud-ui` into `~/.claude/skills/`

### Use

Ask as you normally would: "Build an order management page with filters, search, create and edit", or "This admin page is a mess, make it better". To call it by name, type `/macloud-ui:macloud-ui`.

If your project already has a component library such as shadcn, Ant Design or MUI, the skill keeps it and only brings the decisions and sizes.

### What is inside

- `SKILL.md`: the rules. What to decide first, color, type, spacing, which component to choose, dialogs, motion, wording
- `references/`: page layouts, motion timings, markup, the checklist before delivery
- `assets/`: one CSS file and one JS file without dependencies, plus `check.js`, which finds common faults on a finished page
- `examples/`: two finished pages you can open with a double click

### About the comparison

The same request and the same model (Claude Sonnet 5.6) in an empty folder, once without and once with the skill. The design was not touched by hand; only the randomly generated phone numbers in the sample data were replaced with ones that do not exist. Claude Opus 5.6 starts from a better baseline, so the gap is smaller there. The request and both pages are in [`docs/compare`](docs/compare).

### Good for

Product interfaces people use every day: admin panels, dashboards, internal tools. Not aimed at marketing pages or posters. Light and desktop-width by default.

### Notes

- Made by [MaCloud](https://macloudgo.com/ui). Unofficial, not affiliated with Anthropic.
- The light look was inspired by [shadcn/ui](https://ui.shadcn.com) and [Open WebUI](https://openwebui.com). All code is our own; none of their source, icons or assets are included.
- License: [MIT](LICENSE). Commercial use is fine.
