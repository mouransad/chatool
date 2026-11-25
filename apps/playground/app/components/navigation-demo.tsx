"use client";

import { useState } from "react";
import NavigationBar, { NavigationBarItem } from "@chatool/ui/navigation-bar";
import NavigationRail, {
  NavigationRailFab,
  NavigationRailItem,
  NavigationRailMenuButton,
  NavigationRailSection,
} from "@chatool/ui/navigation-rail";
import HomeFilled from "@chatool/icons/HomeFilled";
import HomeOutlined from "@chatool/icons/HomeOutlined";
import ChatFilled from "@chatool/icons/ChatFilled";
import ChatOutlined from "@chatool/icons/ChatOutlined";
import GroupFilled from "@chatool/icons/GroupFilled";
import GroupOutlined from "@chatool/icons/GroupOutlined";
import StarFilled from "@chatool/icons/StarFilled";
import StarOutlined from "@chatool/icons/StarOutlined";
import FolderFilled from "@chatool/icons/FolderFilled";
import FolderOutlined from "@chatool/icons/FolderOutlined";
import EditFilled from "@chatool/icons/EditFilled";

const PRIMARY = [
  {
    id: "home",
    label: "Home",
    icon: <HomeOutlined />,
    selectedIcon: <HomeFilled />,
  },
  {
    id: "chats",
    label: "Chats",
    icon: <ChatOutlined />,
    selectedIcon: <ChatFilled />,
    badge: 4,
  },
  {
    id: "groups",
    label: "Groups",
    icon: <GroupOutlined />,
    selectedIcon: <GroupFilled />,
  },
];

const SECONDARY = [
  {
    id: "starred",
    label: "Starred",
    icon: <StarOutlined />,
    selectedIcon: <StarFilled />,
  },
  {
    id: "files",
    label: "Shared files",
    icon: <FolderOutlined />,
    selectedIcon: <FolderFilled />,
  },
];

/** A stateful rail (menu button, FAB, section) beside a pane. */
export function NavigationRailDemo({ modal = false }: { modal?: boolean }) {
  const [current, setCurrent] = useState("home");
  const item = ({ id, ...rest }: (typeof PRIMARY)[number]) => (
    <NavigationRailItem
      key={id}
      {...rest}
      selected={current === id}
      onClick={() => setCurrent(id)}
    />
  );
  return (
    <div className="flex h-[34rem] w-full overflow-hidden rounded-xl border border-outline-variant">
      <NavigationRail
        modal={modal}
        divider
        aria-label={modal ? "Modal rail" : "Rail"}
        header={
          <>
            <NavigationRailMenuButton />
            <NavigationRailFab icon={<EditFilled />} label="New chat" />
          </>
        }
      >
        {PRIMARY.map(item)}
        <NavigationRailSection label="Library">
          {SECONDARY.map(item)}
        </NavigationRailSection>
      </NavigationRail>
      <div className="p-6 flex-1 text-body-large text-on-surface">
        Current: <strong>{current}</strong>
      </div>
    </div>
  );
}

/** A stateful bar with the MD3 adaptive item layout. */
export function NavigationBarDemo() {
  const [current, setCurrent] = useState("home");
  return (
    <div className="w-full overflow-hidden rounded-xl border border-outline-variant">
      <NavigationBar aria-label="Bar demo">
        {[...PRIMARY, SECONDARY[0]!].map(({ id, ...rest }) => (
          <NavigationBarItem
            key={id}
            {...rest}
            selected={current === id}
            onClick={() => setCurrent(id)}
          />
        ))}
      </NavigationBar>
    </div>
  );
}
