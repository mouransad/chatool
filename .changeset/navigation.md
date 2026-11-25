---
"@chatool/ui": minor
---

Add `@chatool/ui/navigation-bar` and `@chatool/ui/navigation-rail`, the
Material 3 Expressive navigation bar and navigation rail.

- **Navigation bar** (`NavigationBar` + `NavigationBarItem`): the 64dp flexible
  bar. Items are vertical in compact windows and horizontal from 600px
  (`itemLayout`, or one value per window class), in equal-width or centered
  arrangements. Also `position` (static / fixed / sticky), `hideOnScroll`,
  `visible` and safe-area padding. A Server Component.
- **Navigation rail** (`NavigationRail` + `NavigationRailItem`,
  `NavigationRailSection`, `NavigationRailFab`, `NavigationRailMenuButton`,
  `useNavigationRail`): collapsed 96dp ⇄ expanded 220–360dp on Compose's
  default spatial spring. Items morph from icon-above-label to
  icon-beside-label while the icons stay put, the FAB becomes an extended FAB,
  badges move beside the label, and sections reveal secondary destinations.
- Modal expansion over a scrim (`modal`, also per window class), with Escape /
  scrim press to close, focus kept inside and the page scroll-locked.
  `hideOnCollapse` hides the rail until it's opened. Also `arrangement`
  (top / center / bottom), auto or fixed `expandedWidth`, icon-only collapsed
  items, a hugging or filling indicator, container `color`, `divider` and
  `elevated`.
- Shared items: `icon` + filled `selectedIcon`, required `label`, `selected`
  (→ `aria-current`, the active indicator grows from the center), `badge`
  (dot, count or any `Badge` props), `disabled`, and links via `href` or a
  router link via `asChild`. The press ripple is clipped to the indicator.
- Accessible by default: a named `<nav>` landmark of links / buttons, the label
  as the accessible name (plus the badge's text), Tab plus arrow keys / Home /
  End between items, and `aria-expanded` / `aria-controls` on the menu button.
- Themable through `--md-comp-nav-bar-*`, `--md-comp-nav-rail-*` and
  `--md-comp-nav-*` motion tokens. RTL, dark theme, forced colors and reduced
  motion are supported.

The shared press ripple gains a `hostSelector` option and ignores presses on
`aria-disabled` hosts.
