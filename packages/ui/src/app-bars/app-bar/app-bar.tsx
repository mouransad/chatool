import { Slot } from "radix-ui";
import { cn } from "@chatool/utils";

import AppBarScroll from "./app-bar-scroll";
import type { AppBarProps } from "./app-bar.types";
import {
  appBarHeadline,
  appBarRow,
  appBarSubtitle,
  appBarVariants,
} from "./app-bar.variants";

const AppBar = ({
  align = "start",
  asChild = false,
  className,
  classNames,
  children,
  variant = "small",
  headline,
  headlineAs: Heading = "h1",
  subtitle,
  wrap,
  navigation,
  actions,
  search,
  supportingContent,
  safeArea,
  scrollBehavior = "none",
  scrollContainer,
  scrolled,
  ...props
}: AppBarProps) => {
  const Comp = asChild ? Slot.Root : "header";
  const isSearch = variant === "search";
  const flexible =
    variant === "medium-flexible" || variant === "large-flexible";
  const collapses =
    flexible &&
    (scrollBehavior === "enter-always" ||
      scrollBehavior === "exit-until-collapsed");
  const expandedScale = variant === "large-flexible" ? "large" : "medium";
  const hasSubtitle = Boolean(subtitle);
  const titleAlign = align === "center" ? "text-center" : "text-start";
  const CompactTitle = flexible ? "span" : Heading;
  const supporting = supportingContent ?? (!asChild && children);

  return (
    <Comp
      data-slot="app-bar"
      data-variant={variant}
      data-subtitle={hasSubtitle || undefined}
      data-scrolled={scrolled}
      data-scroll-behavior={scrollBehavior}
      className={cn(
        appBarVariants({ variant, scrollBehavior, safeArea }),
        className,
      )}
      {...props}
    >
      {asChild && <Slot.Slottable>{children}</Slot.Slottable>}
      <div
        data-slot="app-bar-frame"
        className={cn(
          // Contain the expanded row's negative margin even without a supporting row.
          "pointer-events-auto flow-root bg-[var(--_app-bar-surface)] pt-[var(--_app-bar-safe-top,0px)] pr-[var(--_app-bar-safe-right,0px)] pl-[var(--_app-bar-safe-left,0px)] transition-colors duration-[var(--md-sys-motion-duration-short4)] ease-[var(--md-sys-motion-easing-standard)] motion-reduce:transition-none",
          "group-data-[app-bar-shifted]/app-bar:-translate-y-[var(--_app-bar-shift)] group-data-[app-bar-shifted]/app-bar:[clip-path:inset(var(--_app-bar-shift)_-1rem_-1rem)] group-data-[app-bar-shifted]/app-bar:group-has-[:focus-visible]/app-bar:translate-none group-data-[app-bar-shifted]/app-bar:group-has-[:focus-visible]/app-bar:[clip-path:none]",
          classNames?.frame,
        )}
      >
        <div
          data-slot="app-bar-row"
          className={cn(
            appBarRow({
              layout: isSearch
                ? "search"
                : align === "center"
                  ? "centered"
                  : "title",
            }),
            classNames?.row,
          )}
        >
          <div
            data-slot="app-bar-navigation"
            className={cn(
              "col-start-1 row-start-1 flex items-center justify-self-start text-[color:var(--_app-bar-icon-color)] [--_app-bar-icon-color:var(--md-comp-app-bar-navigation-color,var(--md-sys-color-on-surface))]",
              classNames?.navigation,
            )}
          >
            {navigation}
          </div>
          {isSearch ? (
            <div
              data-slot="app-bar-search"
              className={cn(
                "min-w-0 col-start-2 row-start-1 mx-auto w-full max-w-[var(--md-comp-app-bar-search-max-width,45rem)]",
                classNames?.search,
              )}
            >
              {search}
            </div>
          ) : (
            (!flexible || collapses) && (
              <div
                data-slot="app-bar-title"
                aria-hidden={flexible || undefined}
                className={cn(
                  "min-w-0 px-1 col-start-2 row-start-1",
                  align !== "center" &&
                    "group-has-[[data-slot=app-bar-navigation]:empty]/app-bar:ps-3 group-has-[[data-slot=app-bar-actions]:empty]/app-bar:pe-3",
                  titleAlign,
                  flexible &&
                    "pointer-events-none opacity-[var(--_app-bar-compact-opacity,0)] select-none",
                )}
              >
                <CompactTitle
                  data-slot="app-bar-headline"
                  className={cn(
                    appBarHeadline({ scale: "small", wrap: !flexible && wrap }),
                    "block",
                    classNames?.headline,
                  )}
                >
                  {headline}
                </CompactTitle>
                {hasSubtitle && (
                  <span
                    className={cn(
                      appBarSubtitle({
                        scale: "small",
                        wrap: !flexible && wrap,
                      }),
                      "block",
                      classNames?.subtitle,
                    )}
                  >
                    {subtitle}
                  </span>
                )}
              </div>
            )
          )}
          <div
            data-slot="app-bar-actions"
            className={cn(
              "col-start-3 row-start-1 flex items-center justify-self-end text-[color:var(--_app-bar-icon-color)] [--_app-bar-icon-color:var(--md-comp-app-bar-action-color,var(--md-sys-color-on-surface-variant))]",
              classNames?.actions,
            )}
          >
            {actions}
          </div>
        </div>
        {flexible && (
          <div
            data-slot="app-bar-expanded"
            className={cn(
              "-mb-[var(--_app-bar-collapse,0px)] flex min-h-[var(--md-comp-app-bar-expanded-row-height,var(--_app-bar-title-row))] flex-col justify-end px-[var(--md-comp-app-bar-title-inset,1rem)] pb-[var(--md-comp-app-bar-title-bottom-padding,var(--_app-bar-title-bottom,0.75rem))] opacity-[var(--_app-bar-expanded-opacity,1)] [clip-path:inset(0_0_var(--_app-bar-collapse,0px)_0)]",
              titleAlign,
              classNames?.expanded,
            )}
          >
            <Heading
              data-slot="app-bar-headline"
              className={cn(
                appBarHeadline({ scale: expandedScale, wrap: wrap ?? true }),
                classNames?.headline,
              )}
            >
              {headline}
            </Heading>
            {hasSubtitle && (
              <span
                className={cn(
                  appBarSubtitle({ scale: expandedScale, wrap: wrap ?? true }),
                  "mt-1",
                  classNames?.subtitle,
                )}
              >
                {subtitle}
              </span>
            )}
          </div>
        )}
        {supporting != null && supporting !== false && (
          <div
            data-slot="app-bar-supporting"
            className={classNames?.supporting}
          >
            {supporting}
          </div>
        )}
      </div>
      {scrollBehavior !== "none" && (
        <AppBarScroll
          key={variant}
          behavior={scrollBehavior}
          scrollContainer={scrollContainer}
        />
      )}
    </Comp>
  );
};

export default AppBar;
