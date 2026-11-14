---
"@chatool/ui": minor
---

Add `@chatool/ui/menu`, the Material 3 Expressive vertical menu, built as
composable parts on Radix `DropdownMenu` and `ContextMenu`.

- `Menu` (a dropdown) and `ContextMenu` (opened by right click or long press at
  the pointer) share every part: `MenuTrigger` / `ContextMenuTrigger`,
  `MenuContent`, `MenuItem`, `MenuCheckboxItem`, `MenuRadioGroup` +
  `MenuRadioItem`, `MenuGroup`, `MenuLabel`, `MenuDivider` and cascading
  `MenuSub` / `MenuSubTrigger` / `MenuSubContent`.
- The exact MD3 Expressive geometry from the Compose / Material Web tokens and
  the spec art:
  - 16dp elevated surface;
  - 44dp items inset 4dp on every side (a 48dp pitch);
  - 4dp item corners, 12dp on the outer corners of the first and last item;
  - 20dp icons, label-large labels, body-small supporting text, 32dp group
    labels;
  - dividers with 12dp / 2dp padding.
- `standard` and `vibrant` color mappings; a `grouped` layout where each group
  is its own surface, 2dp apart, with Compose's 16 / 8dp group corners and an
  optional per-group `variant`; MD3 web `density` from 0 to -3.
- Selection that follows the spec:
  - selected items morph to the tertiary container and 12dp corners on the
    Expressive spring;
  - a check expands into the leading slot, or the icon swaps;
  - indeterminate checkbox items read as `mixed`;
  - multi-select keeps the menu open and single-select closes it;
  - checked and selected state can be controlled or uncontrolled.
- Expressive motion and states:
  - the menu scales open from the trigger;
  - while a submenu is in use, the inactive menu's corners relax to 8dp;
  - an open submenu's trigger keeps an active layer;
  - the menu's trigger keeps a pressed state while the menu is open;
  - `instant` skips the motion; reduced motion keeps only the fade.
- Accessible by default:
  - WAI-ARIA menu button and menu: arrow keys wrap, typeahead, arrow keys open
    and close submenus, Escape returns focus to the trigger;
  - MD3's focusable disabled items (`focusableWhenDisabled`);
  - items are labelled by their text and described by their supporting text,
    and the trailing shortcut is hidden from screen readers.
- Rendered in the browser's top layer (also inside a modal `<dialog>`), flipped
  to stay on screen and scrollable when long. Also: `matchTriggerWidth`, links
  via `href` / `asChild`, badges and keyboard-shortcut text, and
  `--md-comp-menu-*` tokens for every color, size, shape and motion value.
