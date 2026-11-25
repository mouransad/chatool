import { cn } from "@chatool/utils";

import Fab from "../../buttons/fab/fab";
import { type NavigationRailFabProps } from "./navigation-rail.types";
import { NAVIGATION_RAIL_FAB } from "./navigation-rail.variants";

/**
 * The rail's FAB — MD3: "The container of the navigation rail is ideal for
 * anchoring the FAB to the top of a screen, placing the app's key action
 * above navigation destinations." Put it in the rail's `header`.
 *
 * A 56dp `Fab` at resting elevation 0 (nested in the rail), 20dp from the
 * leading edge so it stays put while the rail expands. With a `label`, it is
 * an icon-only FAB while the rail is collapsed and **morphs into an extended
 * FAB** when it expands ("the FAB should transition into an extended FAB"),
 * on the FAB's own spring — the label remains its accessible name throughout.
 *
 * A Server Component: it follows the rail's `data-expanded` through CSS.
 */
const NavigationRailFab = ({
  icon,
  label,
  color,
  className,
  ...props
}: NavigationRailFabProps) => (
  <Fab
    icon={icon}
    label={label}
    color={color}
    size="small"
    elevation="none"
    className={cn(NAVIGATION_RAIL_FAB, className)}
    {...props}
  />
);

export default NavigationRailFab;
