"use client";

import { Children, type ReactElement, type ReactNode } from "react";
import { cn } from "@chatool/utils";

import Menu, { MenuContent, MenuItem, MenuTrigger } from "../../menus/menu";
import { useLogic } from "./use-logic";

interface BreadcrumbOverflowItem {
  id: string;
  label: string;
  icon?: ReactNode;
  link: ReactElement;
}

interface BreadcrumbOverflowProps {
  label: string;
  trigger: ReactNode;
  triggerClassName: string;
  contentClassName?: string;
  itemClassName?: string;
  items: readonly BreadcrumbOverflowItem[];
}

const BreadcrumbOverflow = ({
  label,
  trigger,
  triggerClassName,
  contentClassName,
  itemClassName,
  items,
}: BreadcrumbOverflowProps) => {
  const {
    triggerRef,
    menuRef,
    ready,
    open,
    locale,
    handleOpenChange,
    handleMenuKeyDown,
    handleMenuClick,
  } = useLogic();

  return (
    <Menu
      modal={false}
      dir={locale.dir}
      open={open}
      onOpenChange={handleOpenChange}
    >
      <MenuTrigger
        ref={triggerRef}
        data-slot="breadcrumb-overflow-trigger"
        data-breadcrumb-ready={ready ? "" : undefined}
        aria-label={label}
        className={triggerClassName}
      >
        {trigger}
      </MenuTrigger>
      <MenuContent
        ref={menuRef}
        data-breadcrumb-overflow-content=""
        aria-hidden={!open || undefined}
        inert={!open || undefined}
        lang={locale.lang}
        sideOffset={4}
        className={cn(
          "min-w-0 max-w-[var(--radix-dropdown-menu-content-available-width)]",
          contentClassName,
        )}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onKeyDownCapture={handleMenuKeyDown}
        onClick={handleMenuClick}
      >
        {items.map((item) => (
          <MenuItem
            asChild
            key={item.id}
            textValue={item.label}
            leadingIcon={item.icon}
            className={cn("min-h-12", itemClassName)}
          >
            {/* Resolve a link streamed by a Server Component before MenuItem slots it. */}
            {Children.toArray(item.link)[0]}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  );
};

export default BreadcrumbOverflow;
