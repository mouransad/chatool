import type * as React from "react";

interface MenuCheckIconProps extends React.ComponentProps<"svg"> {
  /** `check` for checked / selected, `dash` for indeterminate. */
  kind?: "check" | "dash";
}

/**
 * The default selected indicator: Material Symbols `check` (or `remove` for an
 * indeterminate checkbox item), inline so `@chatool/ui` does not depend on
 * `@chatool/icons`. Decorative — the item's `aria-checked` carries the state.
 */
const MenuCheckIcon = ({ kind = "check", ...props }: MenuCheckIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
    fill="currentColor"
    aria-hidden
    focusable="false"
    {...props}
  >
    <path
      d={
        kind === "dash"
          ? "M200-440v-80h560v80H200Z"
          : "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
      }
    />
  </svg>
);

export default MenuCheckIcon;
