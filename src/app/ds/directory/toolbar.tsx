"use client";

import { useState } from "react";
import { SearchField, SegmentedControl } from "@/design-system/controls";

/** Search + view switch row that sits at the top of a Panel. Demo state only. */
export function DirectoryToolbar() {
  const [q, setQ] = useState("");
  const [view, setView] = useState("grid");
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      <SearchField value={q} onValueChange={setQ} placeholder="Search 350 resources" shortcut="⌘K" className="min-w-[220px] flex-1" />
      <SegmentedControl
        ariaLabel="View"
        fullWidth={false}
        value={view}
        onValueChange={setView}
        items={[
          { value: "grid", label: "Grid" },
          { value: "list", label: "List" },
        ]}
      />
    </div>
  );
}
