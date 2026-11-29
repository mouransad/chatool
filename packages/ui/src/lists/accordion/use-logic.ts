"use client";

import { useControllableState } from "../../menus/menu/use-controllable-state";
import { type AccordionProps } from "./accordion.types";

const EMPTY_VALUES: readonly string[] = [];

export const useLogic = (props: AccordionProps) => {
  const single = props.type === "single";
  const collapsible = !single || (props.collapsible ?? true);
  const [value, setValue] = useControllableState<
    string | null | readonly string[]
  >(props.value, props.defaultValue ?? (single ? null : EMPTY_VALUES));

  const openValues =
    typeof value === "string" ? [value] : (value ?? EMPTY_VALUES);

  const toggle = (itemValue: string) => {
    const open = openValues.includes(itemValue);
    if (props.type === "single") {
      if (open && !collapsible) return;
      const next = open ? null : itemValue;
      setValue(next);
      props.onValueChange?.(next);
      return;
    }

    const next = open
      ? openValues.filter((current) => current !== itemValue)
      : [...openValues, itemValue];
    setValue(next);
    props.onValueChange?.(next);
  };

  return {
    openValues,
    toggle,
    collapsible,
    headingLevel: props.headingLevel ?? 3,
  };
};
