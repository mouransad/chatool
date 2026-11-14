"use client";

import { useState } from "react";
import Menu, {
  MenuCheckboxItem,
  MenuContent,
  MenuDivider,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@chatool/ui/menu";
import Button from "@chatool/ui/button";
import SortOutlined from "@chatool/icons/SortOutlined";
import KeyboardArrowDownOutlined from "@chatool/icons/KeyboardArrowDownOutlined";

/** Single-select (closes) + multi-select (stays open) with React state. */
export function MenuSelectionDemo() {
  const [sort, setSort] = useState("date");
  const [columns, setColumns] = useState({ name: true, size: false });
  return (
    <div className="gap-4 flex items-center">
      <Menu>
        <MenuTrigger asChild>
          <Button variant="outlined" startIcon={<SortOutlined />}>
            Sort: {sort}
          </Button>
        </MenuTrigger>
        <MenuContent>
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            <MenuRadioItem value="name">Name</MenuRadioItem>
            <MenuRadioItem value="date">Date modified</MenuRadioItem>
            <MenuRadioItem value="size">Size</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger asChild>
          <Button variant="tonal" endIcon={<KeyboardArrowDownOutlined />}>
            View
          </Button>
        </MenuTrigger>
        <MenuContent variant="vibrant">
          <MenuCheckboxItem
            checked={columns.name}
            onCheckedChange={(name) => setColumns((c) => ({ ...c, name }))}
          >
            Name column
          </MenuCheckboxItem>
          <MenuCheckboxItem
            checked={columns.size}
            onCheckedChange={(size) => setColumns((c) => ({ ...c, size }))}
          >
            Size column
          </MenuCheckboxItem>
          <MenuDivider />
          <MenuSub>
            <MenuSubTrigger>Density</MenuSubTrigger>
            <MenuSubContent>
              <MenuRadioGroup defaultValue="default">
                <MenuRadioItem value="default">Default</MenuRadioItem>
                <MenuRadioItem value="compact">Compact</MenuRadioItem>
              </MenuRadioGroup>
            </MenuSubContent>
          </MenuSub>
        </MenuContent>
      </Menu>
    </div>
  );
}
