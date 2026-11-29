import { useId } from "react";
import { Slot } from "radix-ui";
import PersonRounded from "@chatool/icons/PersonRounded";
import { cn } from "@chatool/utils";

import { AVATAR_PAINT_IN_FORCED_COLORS } from "../config";
import AvatarPhoto from "./avatar-photo";
import AvatarPresenceIndicator from "./avatar-presence";
import type { AvatarProps } from "./avatar.types";
import {
  AVATAR_ACTION,
  AVATAR_OUTLINE,
  AVATAR_STATE_LAYER,
  avatarVariants,
} from "./avatar.variants";
import { getInitials } from "./initials";

const presenceLabels = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
};

const Avatar = ({
  name,
  initials,
  src,
  imgProps,
  fallback,
  presence,
  decorative = false,
  asChild = false,
  size,
  shape,
  color,
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: AvatarProps) => {
  const descriptionId = useId();
  const Comp = asChild ? Slot.Root : "span";
  const label = ariaLabel ?? name?.trim();
  const status =
    presence?.label ?? (presence && presenceLabels[presence.state]);
  const statusIsDescription =
    !decorative && Boolean(status && (label || labelledBy || asChild));
  const hidden = !asChild && (decorative || !(label || labelledBy || status));
  const monogram = initials ?? getInitials(name);
  const fallbackContent = fallback ?? (asChild ? undefined : children);
  const photo = src?.trim() || undefined;
  const srcSet = imgProps?.srcSet?.trim() || undefined;

  return (
    <Comp
      data-slot="avatar"
      role={!asChild && !hidden ? "img" : undefined}
      aria-hidden={hidden || undefined}
      aria-label={
        decorative
          ? undefined
          : label || (!labelledBy && !asChild ? status : undefined)
      }
      aria-labelledby={decorative ? undefined : labelledBy}
      aria-describedby={
        statusIsDescription
          ? [describedBy, descriptionId].filter(Boolean).join(" ")
          : describedBy
      }
      className={cn(
        avatarVariants({ size, shape, color }),
        asChild && AVATAR_ACTION,
        className,
      )}
      {...props}
    >
      {asChild && <Slot.Slottable>{children}</Slot.Slottable>}
      <span
        data-slot="avatar-frame"
        aria-hidden="true"
        className="relative block size-(--avatar-diameter)"
      >
        <span
          className={cn(
            "pointer-events-none absolute inset-[calc(0px_-_var(--avatar-separator-width,0px))] bg-[color:var(--avatar-separator-color,transparent)] forced-colors:bg-[color:Canvas]",
            AVATAR_OUTLINE,
          )}
        />
        <span
          data-slot="avatar-face"
          className={cn(
            "inset-0 absolute isolate grid place-items-center overflow-hidden bg-[color:var(--md-comp-avatar-container-color,var(--avatar-fill))] text-[color:var(--md-comp-avatar-label-text-color,var(--avatar-ink))]",
            AVATAR_OUTLINE,
            AVATAR_PAINT_IN_FORCED_COLORS,
            asChild && AVATAR_STATE_LAYER,
          )}
        >
          {(photo || srcSet) && (
            <AvatarPhoto
              key={JSON.stringify([
                photo,
                srcSet,
                imgProps?.sizes,
                imgProps?.crossOrigin,
                imgProps?.referrerPolicy,
              ])}
              {...imgProps}
              src={photo}
              srcSet={srcSet}
            />
          )}
          <span
            data-slot="avatar-fallback"
            className="min-w-0 pointer-events-none col-start-1 row-start-1 grid size-full place-items-center font-(family-name:--md-sys-typescale-title-medium-font) text-[length:var(--md-comp-avatar-label-size,var(--avatar-text-size,var(--md-sys-typescale-title-medium-size)))] leading-none font-(--md-sys-typescale-title-medium-weight) peer-data-[state=loaded]/avatar-photo:invisible"
          >
            {fallbackContent ??
              (monogram ? (
                <bdi className="max-w-[76%] truncate">{monogram}</bdi>
              ) : (
                <PersonRounded className="size-[var(--md-comp-avatar-icon-size,60%)]" />
              ))}
          </span>
        </span>
        {presence && <AvatarPresenceIndicator state={presence.state} />}
      </span>
      {statusIsDescription && (
        <span id={descriptionId} className="sr-only">
          {status}
        </span>
      )}
    </Comp>
  );
};

export default Avatar;
