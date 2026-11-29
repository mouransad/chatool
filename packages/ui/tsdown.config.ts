import { defineChatoolConfig } from "../../tsdown.preset.ts";

export default defineChatoolConfig({
  entry: {
    // Key = published subpath (`./button`); source lives in the buttons/ family
    // directory. tsdown names output by the entry key, not the path.
    button: "src/buttons/button/index.tsx",
    // Icon-only family member; same subpath=key rule (`./icon-button`). Shares
    // config.ts / spinner / ripple with `button`.
    "icon-button": "src/buttons/icon-button/index.tsx",
    // Expressive paired action and Menu trigger.
    "split-button": "src/buttons/split-button/index.tsx",
    // Layout container that spaces/shapes Button + IconButton children
    // (`./button-group`). Pure server component; no ripple/config wiring.
    "button-group": "src/buttons/button-group/index.tsx",
    // MD3 Expressive FAB + extended FAB in one morphing element (`./fab`).
    // Pure Server Component; its client pieces are the shared `ripple` island
    // and the `fab-label` island below.
    fab: "src/buttons/fab/index.tsx",
    // The loading family (`src/loading/`). All three are client components: they
    // draw per frame, so the directive sits on the view + entry barrel.
    "loading-indicator": "src/loading/loading-indicator/index.tsx",
    "linear-progress": "src/loading/linear-progress/index.tsx",
    "circular-progress": "src/loading/circular-progress/index.tsx",
    // The divider family (`src/dividers/`). Pure Server Component (`./divider`).
    divider: "src/dividers/divider/index.tsx",
    // Server-rendered avatars and groups, with a private image lifecycle island.
    avatar: "src/avatars/avatar/index.tsx",
    "avatar-group": "src/avatars/avatar-group/index.tsx",
    "avatar-photo": "src/avatars/avatar/avatar-photo.tsx",
    // The badge family (`src/badges/`). Pure Server Component (`./badge`); its
    // motion is CSS-only (`@starting-style` + spring `linear()` easings).
    badge: "src/badges/badge/index.tsx",
    // The selection family (`src/selection/`). `./checkbox` is a Server
    // Component over a native input; its client pieces are islands.
    checkbox: "src/selection/checkbox/index.tsx",
    // `./radio` is a Server Component over a native input too; its input is a
    // client island (`radio-input`) so it can join an enclosing `RadioGroup`.
    radio: "src/selection/radio/index.tsx",
    // `./radio-group` is a client component (it provides context): the
    // directive sits on its view + entry barrel.
    "radio-group": "src/selection/radio-group/index.tsx",
    // `./switch` is a Server Component over a native `<input role=switch>`;
    // Enter / touch press / drag live in the `switch-interaction` island.
    switch: "src/selection/switch/index.tsx",
    // The slider family (`src/sliders/`). `./slider` is a client component
    // (it tracks drags and live values): the directive sits on its views +
    // entry barrel. `Slider` and `RangeSlider` ship on the same subpath.
    slider: "src/sliders/slider/index.tsx",
    // The card family (`src/cards/`). `./card` is a Server Component with its
    // parts (media, header, headline, actions, primary action, …) on the same
    // subpath; its only client piece is the shared `ripple` island.
    card: "src/cards/card/index.tsx",
    "image-list": "src/lists/image-list/index.tsx",
    // The overlay family (`src/overlays/`). `./tooltip` is a client component
    // (it holds the open state): the directive sits on its view + entry
    // barrel. `TooltipProvider` and `TooltipAction` ship on the same subpath.
    // The shared overlay modules (`config`, `position`, `use-presence`, …) are
    // inlined, not subpaths.
    tooltip: "src/overlays/tooltip/index.tsx",
    // `./rich-tooltip` is a client component too (the root holds the open
    // state and context): the directive sits on every view, the logic and
    // state hooks, the context and the entry barrel. `RichTooltip` and its
    // parts (`RichTooltipTrigger`, `RichTooltipContent`, `RichTooltipSubhead`,
    // `RichTooltipSupportingText`, `RichTooltipActions`, `RichTooltipAction`)
    // plus `useRichTooltip` / `useRichTooltipState` ship on the same subpath.
    // It reuses the tooltip's controller, manager and caret (inlined).
    "rich-tooltip": "src/overlays/rich-tooltip/index.tsx",
    // The text-field family (`src/text-fields/`). `./text-field` is a Server
    // Component over a native `<input>` / `<textarea>`; every state is CSS.
    "text-field": "src/text-fields/text-field/index.tsx",
    // The chip family (`src/chips/`). `./chip` is a Server Component shell
    // (container + glyphs, every state CSS); its actions are the
    // `chip-actions` island below. `./chip-set` is a client component (it
    // provides context and owns selection + the roving tabindex).
    chip: "src/chips/chip/index.tsx",
    "chip-set": "src/chips/chip-set/index.tsx",
    // The tabs family (`src/tabs/`). `./tabs` is a client component (it owns
    // the selection and drives the indicator / scrolling / swipe): the
    // directive sits on every view + the entry barrel. `Tabs`, `TabList`,
    // `Tab`, `TabPanels` and `TabPanel` ship on the same subpath; its only
    // external client piece is the shared `ripple` island.
    tabs: "src/tabs/tabs/index.tsx",
    // The snackbar family (`src/snackbars/`). `./snackbar` is a client
    // component (the host owns the queue subscription, timers, swipe and
    // announcements): the directive sits on its views + entry barrel.
    // `Snackbar`, `SnackbarHost`, `SnackbarAction`, `SnackbarDismissAction`,
    // `snackbar()`, `createSnackbarQueue` and `useSnackbar` ship on the same
    // subpath; its external client pieces are the shared `ripple` island and
    // the tooltip (inlined from the overlay family).
    snackbar: "src/snackbars/snackbar/index.tsx",
    // The list family (`src/lists/`). `./list` is a **directive-free** barrel:
    // `ListItem`, `ListItemExpandable`, the media parts, `ListItemDragHandle`
    // and `ListDivider` are Server Components, and `List` is a server wrapper
    // over the `list-root` client island (internal entry below), so a static
    // list renders in an RSC with no client code beyond the ripple.
    accordion: "src/lists/accordion/index.tsx",
    list: "src/lists/list/index.tsx",
    "tree-view": "src/lists/tree-view/index.tsx",
    // The menu family (`src/menus/`). `./menu` is a client component (it is
    // built on Radix `DropdownMenu` / `ContextMenu` and owns open / checked
    // state): the directive sits on every view, hook, the context and the
    // entry barrel. `Menu`, `ContextMenu` and every part ship on the same
    // subpath; its external client piece is the shared `ripple` island, and
    // the overlay helpers (`top-layer`, `use-presence`, `MOTION`) are inlined.
    menu: "src/menus/menu/index.tsx",
    // The dialog family (`src/dialogs/`). `./dialog` is a client component
    // (a native `<dialog>` opened with `showModal()`; the root owns the open
    // state): the directive sits on every view, hook, the context and the
    // entry barrel. `Dialog`, every part, `DialogHost`, `dialog` (the
    // imperative confirm / alert / show) and `useDialog` ship on the same
    // subpath; its external client pieces are the shared `ripple` island and
    // the tooltip, and the overlay helpers (`focus`, `scroll-lock`) are
    // inlined.
    dialog: "src/dialogs/dialog/index.tsx",
    // Expressive App Bar. The layout and its slot components are server-safe.
    "app-bar": "src/app-bars/app-bar/index.tsx",
    // The navigation family (`src/navigation/`). `./navigation-bar` and
    // `./navigation-rail` share one server-rendered item
    // (`navigation-item.tsx`, inlined) whose layout is inherited CSS locals.
    // `./navigation-bar` is a pure Server Component; its client pieces are
    // the shared `ripple` and the `navigation-keys` / `navigation-bar-scroll`
    // islands below.
    "navigation-bar": "src/navigation/navigation-bar/index.tsx",
    // `./navigation-rail` is a directive-free barrel too: the items, sections
    // and FAB are Server Components and `NavigationRail` is a server wrapper
    // over the `navigation-rail-root` client island (expand / collapse,
    // modal, width measurement); `NavigationRailMenuButton` is the
    // `navigation-rail-menu-button` client island.
    "navigation-rail": "src/navigation/navigation-rail/index.tsx",
    // Interactive native table with sorting, selection and pagination.
    "data-table": "src/tables/data-table/index.tsx",
    // Server-rendered breadcrumb trail with a private interactive menu trigger.
    breadcrumbs: "src/navigation/breadcrumbs/index.tsx",
    "breadcrumb-overflow": "src/navigation/breadcrumbs/breadcrumb-overflow.tsx",
    // Keep the client's hook in its own entry so the server imports the client
    // boundary directly instead of a shared chunk with a stripped directive.
    "breadcrumb-overflow-logic": "src/navigation/breadcrumbs/use-logic.ts",
    pagination: "src/navigation/pagination/index.tsx",
    // Material adaptive pane scaffold and feed grid. Both are server-safe.
    "adaptive-layout": "src/layouts/adaptive-layout/index.tsx",
    // INTERNAL chunk (no `exports` entry — not a public subpath). The press
    // ripple is the button family's only `"use client"` module; giving it its
    // own entry guarantees the directive is preserved as a distinct client
    // chunk (directive preservation is entry-level), so `button.mjs` can stay
    // directive-free (Server-Component-safe) while importing `./ripple.mjs` as a
    // client boundary. Don't expose `@chatool/ui/ripple`.
    ripple: "src/buttons/ripple.tsx",
    // INTERNAL chunk: the extended FAB's `"use client"` label island, which
    // measures the label so expand ⇄ collapse can spring its width. Keeps
    // `fab.mjs` directive-free. Not a public subpath.
    "fab-label": "src/buttons/fab/fab-label.tsx",
    // INTERNAL chunk, same reason as `ripple`: the checkbox's `"use client"`
    // island that mirrors the `indeterminate` prop onto the DOM-only
    // `input.indeterminate` property. Not a public subpath.
    "checkbox-indeterminate":
      "src/selection/checkbox/checkbox-indeterminate.tsx",
    // INTERNAL chunk: the radio's native `<input>` as a `"use client"` island
    // that reads the optional `RadioGroup` context. Keeps `radio.mjs`
    // directive-free. Not a public subpath.
    "radio-input": "src/selection/radio/radio-input.tsx",
    // INTERNAL chunk: the `RadioGroup` context object. Both `radio-input` and
    // `radio-group` import it, and it must be ONE module instance for the
    // provider and the radios to see each other — an explicit entry gives it a
    // stable, directive-preserving chunk instead of a hashed shared one.
    "radio-group-context": "src/selection/radio-group/radio-group-context.ts",
    // INTERNAL chunk: the switch's `"use client"` interaction island (Enter
    // to toggle, touch/keyboard press feedback, drag to toggle). Keeps
    // `switch.mjs` directive-free. Not a public subpath.
    "switch-interaction": "src/selection/switch/switch-interaction.tsx",
    // INTERNAL chunk: the text field's `"use client"` interaction island
    // (click-to-focus, clear / Escape, password toggle, live counter,
    // auto-grow fallback). Keeps `text-field.mjs` directive-free. Not a public
    // subpath.
    "text-field-interaction":
      "src/text-fields/text-field/text-field-interaction.tsx",
    // INTERNAL chunk: the chip's `"use client"` actions island (primary +
    // remove actions, selection, keyboard, focus after removal). Keeps
    // `chip.mjs` directive-free. Not a public subpath. It must import nothing
    // from `chips/config.ts` / `chip.variants.ts` (the view passes it class
    // strings) so the bundler can't hoist it into a shared chunk.
    "chip-actions": "src/chips/chip/chip-actions.tsx",
    // INTERNAL chunk: the `ChipSet` context + DOM focus helpers. Both
    // `chip-actions` and `chip-set` import it, and it must be ONE module
    // instance for the set and its chips to see each other.
    "chip-set-context": "src/chips/chip-set/chip-set-context.ts",
    // INTERNAL chunk: the `List` behavior root (`"use client"`: roving
    // tabindex, keyboard, listbox selection, reordering). Keeps `list.mjs`
    // directive-free. It must import nothing from `lists/config.ts` /
    // `list.variants.ts` (the wrapper passes the classes) so the bundler can't
    // hoist it into a shared chunk. Not a public subpath.
    "list-root": "src/lists/list/list-root.tsx",
    // INTERNAL chunks: `list-root`'s two `"use client"` hooks. Each is its own
    // entry so every client module of the list is a single-module chunk —
    // a multi-module island imported by another entry gets hoisted into a
    // hashed, directive-less chunk (the client boundary would be lost).
    "list-logic": "src/lists/list/use-logic.ts",
    "list-reorder": "src/lists/list/use-reorder.ts",
    // INTERNAL chunk: an item with a `value` renders its `<li>` through this
    // `"use client"` island (the listbox `option`: `aria-selected`, click to
    // toggle, decorative control sync). Not a public subpath.
    "list-item-option": "src/lists/list/list-item-option.tsx",
    // INTERNAL chunk: the list context + DOM helpers. Both `list-root` and
    // `list-item-option` import it, and it must be ONE module instance for the
    // list and its options to see each other.
    "list-context": "src/lists/list/list-context.ts",
    // INTERNAL chunk: arrow-key / Home / End focus movement between
    // navigation items (bar and rail). Self-attaches to its parent `<nav>`.
    // Not a public subpath.
    "navigation-keys": "src/navigation/navigation-keys.tsx",
    // INTERNAL chunk: the App Bar's optional scroll and resize observer.
    "app-bar-scroll": "src/app-bars/app-bar/app-bar-scroll.tsx",
    // INTERNAL chunk: the navigation bar's `hideOnScroll` watcher. Not a
    // public subpath.
    "navigation-bar-scroll":
      "src/navigation/navigation-bar/navigation-bar-scroll.tsx",
    // INTERNAL chunk: the `NavigationRail` root (`"use client"`: expansion
    // state, modal top layer, width measurement, context). Keeps
    // `navigation-rail.mjs` directive-free. It must import nothing from
    // `navigation/config.ts` / the rail variants (the wrapper passes the
    // classes). Not a public subpath.
    "navigation-rail-root":
      "src/navigation/navigation-rail/navigation-rail-root.tsx",
    // INTERNAL chunk: the root's `"use client"` logic hook — its own entry so
    // every client module of the rail is a single-module chunk.
    "navigation-rail-logic": "src/navigation/navigation-rail/use-logic.ts",
    // INTERNAL chunk: the rail context (+ `useNavigationRail`). Both the root
    // and the menu button import it; it must be ONE module instance.
    "navigation-rail-context":
      "src/navigation/navigation-rail/navigation-rail-context.ts",
    // INTERNAL chunk: `NavigationRailMenuButton` (`"use client"`: it toggles
    // the rail through context). Re-exported by the directive-free barrel.
    "navigation-rail-menu-button":
      "src/navigation/navigation-rail/navigation-rail-menu-button.tsx",
  },
  // react / react-dom (peers), @chatool/utils, radix-ui and cva (deps) —
  // including `react/jsx-runtime` — are externalized automatically.
});
