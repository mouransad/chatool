import { Slot } from "radix-ui";
import { cn } from "@chatool/utils";

import { BASE, DISABLED, FOCUS_RING, STATE_LAYER } from "../../buttons/config";
import Ripple from "../../buttons/ripple";
import type { AppBarSearchProps } from "./app-bar.types";

const AppBarSearch = ({
  align = "start",
  asChild = false,
  children,
  className,
  disabled,
  label,
  leadingIcon,
  trailingIcon,
  type,
  ...props
}: AppBarSearchProps) => {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="app-bar-search-trigger"
      type={asChild ? type : (type ?? "button")}
      disabled={asChild ? undefined : disabled}
      className={cn(
        BASE,
        STATE_LAYER,
        FOCUS_RING,
        DISABLED,
        "min-w-0 px-4 grid min-h-[var(--md-comp-app-bar-search-height,3.5rem)] w-full rounded-full bg-[var(--_app-bar-search-surface,var(--md-comp-app-bar-search-container-color,var(--md-sys-color-surface-container-high)))] text-start font-[family-name:var(--md-sys-typescale-body-large-font)] text-body-large font-[number:var(--md-sys-typescale-body-large-weight)] text-[color:var(--md-comp-app-bar-search-label-color,var(--md-sys-color-on-surface-variant))] [--_state:var(--md-sys-color-on-surface-variant)] motion-reduce:transition-none",
        "forced-colors:outline-1 forced-colors:outline-[ButtonText] forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight]",
        align === "center"
          ? "grid-cols-[minmax(min-content,1fr)_minmax(0,max-content)_minmax(min-content,1fr)] text-center"
          : "grid-cols-[auto_minmax(0,1fr)_auto]",
        className,
      )}
      {...props}
    >
      {asChild && <Slot.Slottable>{children}</Slot.Slottable>}
      <span
        aria-hidden="true"
        className="me-4 empty:me-0 [&_svg]:size-6 col-start-1 row-start-1 justify-self-start text-on-surface"
      >
        {leadingIcon}
      </span>
      <span className="col-start-2 row-start-1 truncate">{label}</span>
      <span
        aria-hidden="true"
        className="ms-4 empty:ms-0 [&_svg]:size-6 col-start-3 row-start-1 justify-self-end"
      >
        {trailingIcon}
      </span>
      <Ripple />
    </Comp>
  );
};

export default AppBarSearch;
