import CheckRounded from "@chatool/icons/CheckRounded";
import CloseRounded from "@chatool/icons/CloseRounded";
import RemoveRounded from "@chatool/icons/RemoveRounded";
import ScheduleRounded from "@chatool/icons/ScheduleRounded";
import { cn } from "@chatool/utils";

import type { AvatarPresenceState } from "./avatar.types";

const states = {
  online: {
    icon: CheckRounded,
    color: "bg-primary text-on-primary",
  },
  away: {
    icon: ScheduleRounded,
    color: "bg-tertiary text-on-tertiary",
  },
  busy: {
    icon: RemoveRounded,
    color: "bg-error text-on-error",
  },
  offline: {
    icon: CloseRounded,
    color: "bg-surface-container-highest text-on-surface",
  },
};

const AvatarPresenceIndicator = ({ state }: { state: AvatarPresenceState }) => {
  const { icon: Icon, color } = states[state];

  return (
    <span
      data-slot="avatar-presence"
      data-presence={state}
      aria-hidden="true"
      className={cn(
        "absolute -end-px -bottom-px grid size-[var(--md-comp-avatar-presence-size,clamp(0.75rem,calc(var(--avatar-diameter)*0.36),1.5rem))] place-items-center rounded-full ring-2 ring-[color:var(--md-comp-avatar-presence-outline-color,var(--md-comp-avatar-group-separator-color,var(--md-sys-color-surface)))] forced-colors:border forced-colors:border-[color:CanvasText]",
        color,
      )}
    >
      <Icon className="size-[80%]" />
    </span>
  );
};

export default AvatarPresenceIndicator;
