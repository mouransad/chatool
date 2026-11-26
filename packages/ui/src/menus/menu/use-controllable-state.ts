"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

/**
 * A value that is **controlled** when `prop` is defined and internal
 * otherwise; `set` always reports through `onChange` (only on a real change).
 * Used for the open state of menus / submenus and the checked state of
 * checkbox / radio items, so every part works both ways.
 */
export const useControllableState = <T>(
  prop: T | undefined,
  defaultProp: T,
  onChange?: (value: T) => void,
) => {
  const [inner, setInner] = useState(defaultProp);
  const controlled = prop !== undefined;
  const value = controlled ? prop : inner;

  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => {
    onChangeRef.current = onChange;
  });

  const valueRef = useRef(value);
  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      if (!Object.is(next, valueRef.current)) {
        // A controlled owner can decline a request. Until it commits a new
        // prop, repeating the same user action must still notify the owner.
        if (!controlled) valueRef.current = next;
        onChangeRef.current?.(next);
      }
    },
    [controlled],
  );

  return [value, set] as const;
};
