"use client";

import { createContext } from "react";

import { type AccordionHeadingLevel } from "./accordion.types";

export const AccordionContext = createContext<{
  openValues: readonly string[];
  collapsible: boolean;
  headingLevel: AccordionHeadingLevel;
  toggle: (value: string) => void;
} | null>(null);
