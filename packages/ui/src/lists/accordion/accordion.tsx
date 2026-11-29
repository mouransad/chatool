"use client";

import { Slot } from "radix-ui";
import { cn } from "@chatool/utils";

import { AccordionContext } from "./accordion-context";
import { type AccordionProps } from "./accordion.types";
import { accordionVariants } from "./accordion.variants";
import { useLogic } from "./use-logic";

const Accordion = (props: AccordionProps) => {
  const context = useLogic(props);
  const {
    asChild,
    variant,
    className,
    children,
    type: _type,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    collapsible: _collapsible,
    headingLevel: _headingLevel,
    ...rest
  } = props;
  const Root = asChild ? Slot.Root : "div";

  return (
    <AccordionContext value={context}>
      <Root
        {...rest}
        data-slot="accordion"
        className={cn(accordionVariants({ variant }), className)}
      >
        {children}
      </Root>
    </AccordionContext>
  );
};

export default Accordion;
