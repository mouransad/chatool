"use client";

import { useState } from "react";
import DownloadOutlined from "@chatool/icons/DownloadOutlined";
import { MenuItem } from "@chatool/ui/menu";
import SplitButton from "@chatool/ui/split-button";

const variants = ["elevated", "filled", "tonal", "outlined"] as const;
const sizes = ["xs", "s", "m", "l", "xl"] as const;
const alternatives = ["CSV", "JSON"] as const;

export function SplitButtonDemo() {
  const [result, setResult] = useState("Choose an export format");

  const action = {
    startIcon: <DownloadOutlined />,
    actionProps: { onClick: () => setResult("Exported as PDF") },
    menuLabel: "More export formats",
    menu: alternatives.map((format) => (
      <MenuItem
        key={format}
        onSelect={() => setResult(`Exported as ${format}`)}
      >
        Export {format}
      </MenuItem>
    )),
  };

  return (
    <div className="gap-5 grid w-full">
      <div className="gap-3 flex flex-wrap items-center">
        {variants.map((variant) => (
          <SplitButton key={variant} {...action} variant={variant}>
            Export PDF
          </SplitButton>
        ))}
      </div>
      <div className="gap-3 flex flex-wrap items-center">
        {sizes.map((size) => (
          <SplitButton key={size} {...action} size={size} variant="tonal">
            Export
          </SplitButton>
        ))}
      </div>
      <div className="gap-3 flex flex-wrap items-center">
        <SplitButton {...action} disabled>
          Export PDF
        </SplitButton>
        <SplitButton {...action} loading>
          Exporting PDF
        </SplitButton>
      </div>
      <output className="text-body-small text-on-surface-variant">
        {result}
      </output>
    </div>
  );
}
