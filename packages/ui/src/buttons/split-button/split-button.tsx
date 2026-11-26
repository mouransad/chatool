"use client";

import { cn } from "@chatool/utils";

import Menu from "../../menus/menu/menu";
import MenuContent from "../../menus/menu/menu-content";
import MenuTrigger from "../../menus/menu/menu-trigger";
import Ripple from "../ripple";
import Spinner from "../spinner";
import type { SplitButtonProps } from "./split-button.types";
import {
  actionSegment,
  chevron,
  menuSegment,
  plate,
  splitButtonVariants,
} from "./split-button.variants";
import { useLogic } from "./use-logic";

const SplitButton = ({
  children,
  className,
  variant,
  size,
  startIcon,
  menu,
  menuLabel,
  actionProps = {},
  triggerProps = {},
  menuProps = {},
  disabled = false,
  loading = false,
  loadingIndicator,
  open,
  defaultOpen,
  onOpenChange,
  dir,
  ...props
}: SplitButtonProps) => {
  const {
    className: actionClassName,
    type = "button",
    ...action
  } = actionProps;
  const triggerDisabled = disabled || Boolean(triggerProps.disabled);
  const logic = useLogic({
    open,
    defaultOpen,
    onOpenChange,
    dir,
    disabled: triggerDisabled,
    triggerProps,
    menuProps,
  });
  // Popper measures the hit target. Reserve 4px from the painted edge even
  // when the 48px hit target extends above and below a short visual.
  const verticalSide =
    !menuProps.side || menuProps.side === "top" || menuProps.side === "bottom";
  const hitInset = size === "xs" ? 8 : !size || size === "s" ? 4 : 0;

  return (
    <Menu
      open={logic.open}
      onOpenChange={logic.setOpen}
      dir={logic.dir}
      modal={false}
    >
      <div
        {...props}
        dir={dir}
        data-slot="split-button"
        role="group"
        className={cn(
          splitButtonVariants({
            variant: variant ?? "filled",
            size: size ?? "s",
          }),
          className,
        )}
      >
        <button
          {...action}
          type={type}
          data-slot="split-button-action"
          data-loading={loading || undefined}
          aria-busy={loading || undefined}
          disabled={disabled || action.disabled || loading}
          className={cn(actionSegment, actionClassName)}
        >
          <span data-slot="split-button-plate" aria-hidden className={plate}>
            <Ripple
              hostSelector='[data-slot="split-button-action"]'
              className="motion-reduce:hidden"
            />
          </span>
          <span
            className={cn(
              "min-w-0 inline-flex items-center justify-center gap-[var(--split-label-gap)]",
              loading && "opacity-0",
            )}
          >
            {startIcon && (
              <span
                aria-hidden
                className="shrink-0 [&_svg]:size-[var(--split-action-icon)]"
              >
                {startIcon}
              </span>
            )}
            {children}
          </span>
          {loading && (
            <span
              aria-hidden
              className="inset-0 pointer-events-none absolute grid place-items-center"
            >
              {loadingIndicator ?? (
                <Spinner className="motion-reduce:animate-none" />
              )}
            </span>
          )}
        </button>
        <MenuTrigger
          {...triggerProps}
          {...logic.triggerBehavior}
          type="button"
          disabled={triggerDisabled}
          aria-label={menuLabel}
          data-slot="split-button-trigger"
          className={cn(menuSegment, triggerProps.className)}
        >
          <span data-slot="split-button-plate" aria-hidden className={plate}>
            <Ripple
              centered
              hostSelector='[data-slot="split-button-trigger"]'
              className="motion-reduce:hidden"
            />
          </span>
          <svg
            aria-hidden
            focusable="false"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={chevron}
          >
            <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
          </svg>
        </MenuTrigger>
      </div>
      <MenuContent
        sideOffset={4 - (verticalSide ? hitInset : 0)}
        {...menuProps}
        {...logic.menuBehavior}
        inert={!logic.open || undefined}
      >
        {menu}
      </MenuContent>
    </Menu>
  );
};

export default SplitButton;
