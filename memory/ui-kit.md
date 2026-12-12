---
name: ui-kit
description: Components come from @kujoforall/paper-ui; the terminal look is a token retheme in globals.css
metadata:
  type: project
---

The site has no `components/ui/` folder and no shadcn. Buttons, cards, images, tables,
pagination, skeletons, empty and error states, the theme toggle and the photo viewer
are imported from `@kujoforall/paper-ui`.

**Retheme:** `app/globals.css` imports the kit's stylesheet and then overrides its
tokens in `:root` and `.dark`: slate ink, cyan accent, dark terminal surfaces, and
`--font-mono` as the body face. Class names are the kit's (`text-ink-secondary`,
`bg-surface-raised`, `border-hairline`, `text-accent`), not shadcn's.

**How to apply:**
- Reach for a kit component before writing one. Site-only text styles live in
  `components/typography.tsx`.
- Change the look by changing a token, not by hardcoding a colour on a component.
- In dark mode `--accent-ink` is dark, because white on the bright cyan fill fails AA.
- `buttonVariants()` is a client export: a server component uses `<Button asChild>`.
- The kit's `ThemeToggle` needs `ThemeProvider` and `TooltipProvider`, both mounted in
  `components/providers/provider.tsx`. The before-paint script is `themeInitScript()`.

**The navbar is the site's own** (`components/Navbar.tsx`), with handwritten
links. The owner tried the kit's `TopBarShell` on 2026-12-12 and preferred the
old menu's character, keeping only the kit's menu icon and slide-in: the phone
menu is the kit's `Sheet` at full width, holding the logo, the large numbered
links and the contact footer.

**Touch screens:** anything revealed on hover is also shown under
`@media (hover: none)`, and the home page's `ModelViewer` ignores touches
unless it is full screen, because a drag on it would otherwise stop the page
scrolling.
