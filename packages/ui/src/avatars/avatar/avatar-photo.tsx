"use client";

import { useCallback, useState } from "react";
import { cn } from "@chatool/utils";

import type { AvatarImageProps } from "./avatar.types";

/** Keep the native image request and check images that completed before hydration. */
const AvatarPhoto = ({
  src,
  className,
  onLoad,
  onError,
  ...props
}: AvatarImageProps & { src?: string }) => {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  const readImage = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) {
      setState(image.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  return (
    <img
      decoding="async"
      draggable={false}
      {...props}
      ref={readImage}
      src={src}
      alt=""
      data-slot="avatar-image"
      data-state={state}
      className={cn(
        "peer/avatar-photo inset-0 pointer-events-none absolute size-full object-cover opacity-0 data-[state=loaded]:opacity-100 motion-safe:transition-opacity motion-safe:duration-(--md-sys-motion-duration-short3) motion-safe:ease-(--md-sys-motion-easing-standard-decelerate)",
        className,
      )}
      onLoad={(event) => {
        setState("loaded");
        onLoad?.(event);
      }}
      onError={(event) => {
        setState("error");
        onError?.(event);
      }}
    />
  );
};

export default AvatarPhoto;
