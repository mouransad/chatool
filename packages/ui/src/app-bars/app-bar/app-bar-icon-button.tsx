import { cn } from "@chatool/utils";

import IconButton from "../../buttons/icon-button";
import type { AppBarIconButtonProps } from "./app-bar.types";

const AppBarIconButton = ({
  className,
  selected,
  variant,
  ...props
}: AppBarIconButtonProps) => (
  <IconButton
    {...props}
    size="s"
    selected={selected}
    variant={variant}
    className={cn(
      "m-1 after:-inset-1 [&_svg]:size-6 shrink-0 after:absolute after:content-['']",
      "forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight] forced-colors:focus-visible:outline-solid",
      !selected &&
        (variant == null || variant === "standard") &&
        "text-[color:var(--md-comp-icon-button-icon-color,var(--_app-bar-icon-color,var(--md-sys-color-on-surface-variant)))] [--_state:var(--_app-bar-icon-color,var(--md-sys-color-on-surface-variant))]",
      className,
    )}
  />
);

export default AppBarIconButton;
