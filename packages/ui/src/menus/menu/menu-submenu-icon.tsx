import type * as React from "react";

/**
 * The submenu indicator: Material Symbols `arrow_right` (a small filled
 * triangle, as in the MD3 spec art), inline so `@chatool/ui` does not depend on
 * `@chatool/icons`. Decorative — the trigger's `aria-haspopup` /
 * `aria-expanded` carry the meaning. Mirrored for right-to-left by the slot.
 */
const MenuSubmenuIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    fill="currentColor"
    aria-hidden
    focusable="false"
    {...props}
  >
    <path d="M400-280v-400l200 200-200 200Z" />
  </svg>
);

export default MenuSubmenuIcon;
