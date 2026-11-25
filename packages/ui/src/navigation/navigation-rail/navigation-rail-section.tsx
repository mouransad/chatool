import { useId } from "react";
import { cn } from "@chatool/utils";

import { type NavigationRailSectionProps } from "./navigation-rail.types";
import {
  NAVIGATION_RAIL_SECTION_BODY,
  NAVIGATION_RAIL_SECTION_HEADER,
  NAVIGATION_RAIL_SECTION_LABEL,
  NAVIGATION_RAIL_SECTION_LIST,
  navigationRailSectionVariants,
} from "./navigation-rail.variants";

/**
 * A titled group of destinations — MD3's expanded-rail **section header**
 * with secondary destinations ("Once expanded, the rail can reveal secondary
 * destinations not visible when collapsed").
 *
 * By default (`visibility="expanded"`) the whole section folds open with the
 * rail and is `visibility: hidden` while collapsed, so its links can't be
 * reached until it shows. With `visibility="always"` its destinations stay in
 * the collapsed rail and only the header folds away.
 *
 * A Server Component: an `<li>` holding the header and a nested list named by
 * it (`aria-labelledby`).
 */
const NavigationRailSection = ({
  label,
  visibility,
  className,
  children,
  ...props
}: NavigationRailSectionProps) => {
  const labelId = useId();

  return (
    <li
      data-slot="nav-rail-section"
      data-visibility={visibility ?? "expanded"}
      className={cn(navigationRailSectionVariants({ visibility }), className)}
      {...props}
    >
      <div className={NAVIGATION_RAIL_SECTION_BODY}>
        <div className={NAVIGATION_RAIL_SECTION_HEADER}>
          <span
            id={labelId}
            data-slot="nav-rail-section-label"
            className={NAVIGATION_RAIL_SECTION_LABEL}
          >
            {label}
          </span>
        </div>
        <ul
          role="list"
          aria-labelledby={labelId}
          className={NAVIGATION_RAIL_SECTION_LIST}
        >
          {children}
        </ul>
      </div>
    </li>
  );
};

export default NavigationRailSection;
