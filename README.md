# pi-inline-colors

A lightweight [Pi](https://pi.dev) extension that renders inline colored text in assistant Markdown using `[color=...]...[/color]` tags.

- Runs locally inside Pi's Markdown renderer (zero extra tool calls or runtime dependencies).
- Uses foreground-only ANSI resets (`\x1b[39m`), so surrounding **bold**, *italic*, and heading styles remain intact.
- Supports hot-reloading with `/reload` and composes cleanly with `pi-color-preview`.

## Install

```bash
pi install npm:pi-inline-colors
```

Or directly from GitHub:

```bash
pi install git:github.com/avivace/pi-colors
```

## Usage

Write inline `[color=<name|#hex>]...[/color]` tags in assistant responses:

```markdown
- **[color=orange][WORKAROUND][/color]** Used `gh api` directly.
- [color=green]PASS[/color] / [color=yellow]WARN[/color] / [color=red]BLOCK[/color]
- Custom hex: [color=#FF5733]coral[/color] or [color=#0cf]sky[/color]
```

### Supported colors

- **Named:** `orange`, `red`, `green`, `yellow`, `blue`, `cyan`, `purple`, `magenta`, `pink`, `white`, `black`, `gray`, `grey`
- **Hex:** `#RRGGBB` and `#RGB`

Unknown color names are left untouched.

### Teaching Pi to use it

Add a one-line instruction to `~/.pi/agent/AGENTS.md` (or your project's `AGENTS.md`):

```markdown
- To render colored inline text in Pi, wrap it with `[color=<name|#hex>]text[/color]` (e.g. `[color=orange][WORKAROUND][/color]`).
```

## Development

```bash
npm test
pi -e ./src/index.ts
```

## License

MIT
