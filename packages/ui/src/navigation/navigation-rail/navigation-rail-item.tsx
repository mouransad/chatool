import NavigationItem from "../navigation-item";
import { type NavigationRailItemProps } from "./navigation-rail.types";
import { NAVIGATION_RAIL_ITEM } from "./navigation-rail.variants";

/**
 * A navigation rail destination: icon + label (+ optional badge) with the MD3
 * active indicator, a filled `selectedIcon`, and the press ripple. Collapsed,
 * the label sits under a 56 × 32dp indicator; expanded, beside the icon inside
 * a 56dp-tall indicator that hugs it — the item morphs between the two with
 * the rail. The touch target always spans the rail's full width.
 *
 * - `href` → a link (`<a>`); no `href` → a `<button>`; `asChild` → your own
 *   element (e.g. a router `<Link>`).
 * - `selected` sets `aria-current="page"` (or `current`).
 *
 * A Server Component: it reads the rail's state from CSS, not context.
 */
const NavigationRailItem = (props: NavigationRailItemProps) => (
  <NavigationItem
    {...props}
    slot="nav-rail-item"
    liClassName={NAVIGATION_RAIL_ITEM}
  />
);

export default NavigationRailItem;
