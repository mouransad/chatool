import NavigationItem from "../navigation-item";
import { type NavigationBarItemProps } from "./navigation-bar.types";
import { NAVIGATION_BAR_ITEM } from "./navigation-bar.variants";

/**
 * A navigation bar destination: icon + label (+ optional badge), with the MD3
 * active indicator, a filled `selectedIcon`, and the press ripple. Vertical or
 * horizontal according to the bar's `itemLayout`.
 *
 * - `href` → a link (`<a>`); no `href` → a `<button>`; `asChild` → your own
 *   element (e.g. a router `<Link>`).
 * - `selected` sets `aria-current="page"` (or `current`).
 *
 * A Server Component; see `NavigationItem` for the anatomy.
 */
const NavigationBarItem = (props: NavigationBarItemProps) => (
  <NavigationItem
    {...props}
    slot="nav-bar-item"
    liClassName={NAVIGATION_BAR_ITEM}
  />
);

export default NavigationBarItem;
