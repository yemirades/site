"use client";

import { useState } from "react";
import { AlignmentControl, IconButton, NumberField, SearchField, SegmentedControl, type TextAlign } from "@/design-system/controls";

/** Typography panel: the Figma inspector pattern built from DS controls. */
export function ControlsDemo() {
  const [range, setRange] = useState("day");
  const [lineHeight, setLineHeight] = useState<number | null>(100);
  const [tracking, setTracking] = useState<number | null>(-0.5);
  const [align, setAlign] = useState<TextAlign>("center");
  const [q, setQ] = useState("");
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-4 rounded-[var(--radius-panel)] bg-card p-5">
        <span className="ds-eyebrow">Typography panel</span>
        <div className="grid grid-cols-2 gap-2">
          <NumberField label="Line height" icon="line-height" unit="%" min={0} max={1000} value={lineHeight} onValueChange={setLineHeight} placeholder="Auto" />
          <NumberField label="Letter spacing" icon="letter-spacing" unit="px" step={0.1} min={-100} max={100} value={tracking} onValueChange={setTracking} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[length:var(--fs-caption)] leading-[var(--lh-caption)] text-muted-foreground">Alignment</span>
          <AlignmentControl value={align} onValueChange={setAlign} />
        </div>
        <p className="ds-small" style={{ textAlign: align, lineHeight: lineHeight === null ? undefined : `${lineHeight}%`, letterSpacing: `${tracking ?? 0}px` }}>
          Drag the icons to scrub, use arrows to nudge, Shift for x10.
        </p>
      </div>
      <div className="flex flex-col gap-4 rounded-[var(--radius-panel)] bg-card p-5">
        <span className="ds-eyebrow">Segmented control and search</span>
        <SegmentedControl ariaLabel="Range" value={range} onValueChange={setRange} items={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]} />
        <SegmentedControl size="compact" ariaLabel="Range compact" value={range} onValueChange={setRange} items={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]} />
        <SearchField value={q} onValueChange={setQ} shortcut="⌘K" placeholder="Search components" />
        <SearchField size="compact" value={q} onValueChange={setQ} placeholder="Search (compact)" />
        <span className="ds-eyebrow">Icon buttons</span>
        <div className="flex flex-wrap items-center gap-2">
          {(["primary", "secondary", "tertiary", "ghost", "destructive"] as const).map((v) => (
            <IconButton key={v} variant={v} icon={v === "destructive" ? "x" : "plus"} label={`${v} icon button`} size="default" />
          ))}
          {(["primary", "secondary", "tertiary", "ghost", "destructive"] as const).map((v) => (
            <IconButton key={v + "c"} variant={v} icon={v === "destructive" ? "x" : "settings"} label={`${v} compact icon button`} />
          ))}
        </div>
      </div>
    </div>
  );
}
