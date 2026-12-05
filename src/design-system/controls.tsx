"use client";

/*
 * Mirat DS — inspector-style controls.
 *
 * Behaviour follows Figma's properties panel; the full rules are in CONTROLS.md.
 *   SegmentedControl  single choice, sliding raised pill, roving arrow keys
 *   AlignmentControl  SegmentedControl with the four text-align icons
 *   NumberField       icon + value + unit; drag the icon to scrub, arrows nudge,
 *                     expressions allowed, Enter commits, Esc reverts
 *   SearchField       icon, clear button, Esc clears, optional shortcut hint
 *   IconButton        square icon-only button (28px compact, 36px default), label required
 *
 * Styling is tokens only (see tokens.css). Heights: default 36px, compact 28px.
 */

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useIcons, type IconName } from "@/lib/icon-context";
import { cn } from "@/lib/utils";
import { DsIcon, type GlyphName } from "./icon";

export type ControlSize = "default" | "compact";

/* ------------------------------------------------------------------ */
/* SegmentedControl                                                     */
/* ------------------------------------------------------------------ */
export type SegmentItem<T extends string> = {
  value: T;
  label?: string;
  icon?: GlyphName;
  /** Required for icon-only items. */
  ariaLabel?: string;
  disabled?: boolean;
};

export function SegmentedControl<T extends string>({
  value,
  onValueChange,
  items,
  size = "default",
  fullWidth = true,
  disabled = false,
  ariaLabel,
  className,
}: {
  value: T;
  onValueChange: (value: T) => void;
  items: SegmentItem<T>[];
  size?: ControlSize;
  fullWidth?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const compact = size === "compact";
  const selected = items.findIndex((i) => i.value === value);

  function move(from: number, dir: 1 | -1) {
    for (let step = 1; step <= items.length; step++) {
      const n = (from + dir * step + items.length * 2) % items.length;
      if (!items[n].disabled) return n;
    }
    return from;
  }

  function onKeyDown(e: ReactKeyboardEvent, i: number) {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = move(i, 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = move(i, -1);
    else if (e.key === "Home") next = move(-1, 1);
    else if (e.key === "End") next = move(items.length, -1);
    if (next === null) return;
    e.preventDefault();
    onValueChange(items[next].value);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      className={cn(
        "relative items-stretch gap-0 rounded-[var(--radius-lg)] bg-[var(--tint)] p-0.5",
        fullWidth ? "flex w-full" : "inline-flex",
        disabled && "opacity-50",
        className,
      )}
    >
      {items.map((it, i) => {
        const active = i === selected;
        const off = disabled || it.disabled;
        return (
          <button
            key={it.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={it.ariaLabel}
            disabled={off}
            tabIndex={active || (selected === -1 && i === 0) ? 0 : -1}
            onClick={() => onValueChange(it.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative isolate flex flex-1 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-[calc(var(--radius-lg)-2px)] px-3 font-medium outline-none transition-colors duration-[var(--dur-fast)] focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-[var(--focus-ring)] disabled:cursor-default",
              compact ? "h-6 text-[length:var(--fs-caption)]" : "h-8 text-[length:var(--fs-body)]",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground disabled:hover:text-muted-foreground",
              !active && !off && "hover:bg-[var(--hover)]",
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                aria-hidden
                className="absolute inset-0 -z-10 rounded-[calc(var(--radius-lg)-2px)] bg-[var(--segment-selected)] shadow-surface-2"
                transition={{ type: "spring", duration: 0.16, bounce: 0 }}
              />
            )}
            {it.icon && <DsIcon name={it.icon} size={compact ? 14 : 16} />}
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AlignmentControl                                                     */
/* ------------------------------------------------------------------ */
export type TextAlign = "left" | "center" | "right" | "justify";

export function AlignmentControl({
  value,
  onValueChange,
  justify = false,
  size = "compact",
  disabled,
  className,
}: {
  value: TextAlign;
  onValueChange: (value: TextAlign) => void;
  /** Add the fourth, justify, option. */
  justify?: boolean;
  size?: ControlSize;
  disabled?: boolean;
  className?: string;
}) {
  const items: SegmentItem<TextAlign>[] = [
    { value: "left", icon: "align-left", ariaLabel: "Align left" },
    { value: "center", icon: "align-center", ariaLabel: "Align center" },
    { value: "right", icon: "align-right", ariaLabel: "Align right" },
    ...(justify ? [{ value: "justify" as const, icon: "align-left-justified" as const, ariaLabel: "Justify" }] : []),
  ];
  return (
    <SegmentedControl
      items={items}
      value={value}
      onValueChange={onValueChange}
      size={size}
      disabled={disabled}
      ariaLabel="Text alignment"
      className={className}
    />
  );
}

/* ------------------------------------------------------------------ */
/* NumberField                                                          */
/* ------------------------------------------------------------------ */
function evaluate(expr: string): number | null {
  const clean = expr.replace(/[a-z%\s]+$/gi, "").trim();
  if (clean === "") return null;
  if (!/^[\d+\-*/().\s]+$/.test(clean)) return NaN;
  try {
    // Whitelisted to digits and arithmetic characters above.
    const v = Function(`"use strict"; return (${clean});`)();
    return typeof v === "number" && Number.isFinite(v) ? v : NaN;
  } catch {
    return NaN;
  }
}

export function NumberField({
  label,
  icon,
  value,
  onValueChange,
  unit = "",
  min,
  max,
  step = 1,
  decimals = 2,
  placeholder = "Auto",
  size = "compact",
  disabled,
  ariaLabel,
  className,
}: {
  label?: string;
  icon?: GlyphName;
  /** null means "auto" (shows the placeholder). */
  value: number | null;
  onValueChange: (value: number | null) => void;
  /** Suffix shown after the number: "px", "%", "°". */
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  decimals?: number;
  placeholder?: string;
  size?: ControlSize;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const id = useId();
  const [text, setText] = useState<string | null>(null); // non-null while editing
  const drag = useRef<{ x: number; start: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const compact = size === "compact";

  const clamp = (n: number) => {
    let v = n;
    if (min !== undefined) v = Math.max(min, v);
    if (max !== undefined) v = Math.min(max, v);
    return Number(v.toFixed(decimals));
  };
  const shown = value === null ? "" : `${Number(value.toFixed(decimals))}${unit}`;

  function commit(raw: string) {
    const v = evaluate(raw);
    if (v === null) onValueChange(null);
    else if (!Number.isNaN(v)) onValueChange(clamp(v));
    setText(null);
  }

  function nudge(dir: 1 | -1, e: { shiftKey: boolean; altKey: boolean }) {
    const mult = e.shiftKey ? 10 : e.altKey ? 0.1 : 1;
    onValueChange(clamp((value ?? 0) + dir * step * mult));
  }

  function onKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      commit(e.currentTarget.value);
      e.currentTarget.blur();
    } else if (e.key === "Escape") {
      setText(null);
      e.currentTarget.blur();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      nudge(e.key === "ArrowUp" ? 1 : -1, e);
      setText(null);
    }
  }

  function onScrubDown(e: ReactPointerEvent<HTMLSpanElement>) {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, start: value ?? 0 };
  }
  function onScrubMove(e: ReactPointerEvent<HTMLSpanElement>) {
    if (!drag.current) return;
    const mult = e.shiftKey ? 10 : e.altKey ? 0.1 : 1;
    onValueChange(clamp(drag.current.start + (e.clientX - drag.current.x) * step * mult));
  }
  function onScrubUp(e: ReactPointerEvent<HTMLSpanElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    drag.current = null;
  }

  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-[length:var(--fs-caption)] leading-[var(--lh-caption)] text-muted-foreground">
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex items-center gap-2 rounded-[var(--radius-lg)] bg-secondary px-2.5 transition-shadow duration-[var(--dur-fast)]",
          "hover:not-focus-within:shadow-[inset_0_0_0_1px_var(--border-strong)] focus-within:bg-[var(--selected)]",
          compact ? "h-7" : "h-9",
          disabled && "pointer-events-none opacity-50",
        )}
      >
        {icon && (
          <span
            onPointerDown={onScrubDown}
            onPointerMove={onScrubMove}
            onPointerUp={onScrubUp}
            onPointerCancel={onScrubUp}
            onDoubleClick={() => inputRef.current?.focus()}
            title="Drag to change"
            className="flex cursor-ew-resize touch-none select-none items-center text-muted-foreground"
          >
            <DsIcon name={icon} size={compact ? 14 : 16} />
          </span>
        )}
        <input
          id={id}
          ref={inputRef}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          aria-label={label ? undefined : ariaLabel}
          disabled={disabled}
          placeholder={placeholder}
          value={text ?? shown}
          onFocus={(e) => {
            setText(shown);
            e.currentTarget.select();
          }}
          onChange={(e) => setText(e.target.value)}
          onBlur={(e) => {
            if (text !== null) commit(e.currentTarget.value);
          }}
          onKeyDown={onKeyDown}
          className="w-full min-w-0 bg-transparent text-[length:var(--fs-body)] text-foreground outline-none placeholder:text-faint-foreground focus-visible:outline-none"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* SearchField                                                          */
/* ------------------------------------------------------------------ */
export function SearchField({
  value,
  onValueChange,
  placeholder = "Search",
  shortcut,
  size = "default",
  disabled,
  ariaLabel = "Search",
  className,
}: {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  /** Hint such as "⌘K". When set, Cmd/Ctrl+K focuses the field. */
  shortcut?: string;
  size?: ControlSize;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const compact = size === "compact";

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);

  return (
    <div
      role="search"
      className={cn(
        "flex items-center gap-2 rounded-[var(--radius-lg)] bg-secondary pl-3 pr-1.5 transition-shadow duration-[var(--dur-fast)]",
        "hover:not-focus-within:shadow-[inset_0_0_0_1px_var(--border-strong)] focus-within:bg-[var(--selected)]",
        compact ? "h-7" : "h-9",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <DsIcon name="search" size={compact ? 14 : 18} className="text-muted-foreground" />
      <input
        ref={inputRef}
        type="text"
        aria-label={ariaLabel}
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (value) onValueChange("");
            else e.currentTarget.blur();
          }
        }}
        className="w-full min-w-0 bg-transparent text-[length:var(--fs-body)] text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onValueChange("");
            inputRef.current?.focus();
          }}
          className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:bg-[var(--hover)] hover:text-foreground"
        >
          <DsIcon name="x" size={14} />
        </button>
      ) : (
        shortcut &&
        !focused && (
          <kbd className="mr-1 shrink-0 rounded-[var(--radius-sm)] bg-[var(--tint)] px-1.5 text-[length:var(--fs-micro)] leading-[var(--lh-micro)] font-medium text-faint-foreground">
            {shortcut}
          </kbd>
        )
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* IconButton                                                           */
/* ------------------------------------------------------------------ */
/**
 * Square button with one icon. Same variants and press effect as Button.
 * `label` is required: it is the accessible name and the native tooltip.
 * `icon` is an icon slot name (see /ds/icons), not a glyph name.
 */
export function IconButton({
  icon,
  glyph,
  label,
  variant = "secondary",
  size = "compact",
  disabled,
  loading,
  onClick,
  className,
}: {
  /** Icon slot name (see /ds/icons). Give either `icon` or `glyph`. */
  icon?: IconName;
  /** A Tabler glyph name from tabler.ts, for icons that have no slot (code, check...). */
  glyph?: GlyphName;
  label: string;
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "destructive";
  size?: ControlSize;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const icons = useIcons();
  const Icon = icon ? icons[icon] : null;
  const compact = size === "compact";
  return (
    <Button
      variant={variant}
      size={compact ? "icon-compact" : "icon"}
      aria-label={label}
      title={label}
      disabled={disabled}
      loading={loading}
      onClick={onClick}
      className={className}
    >
      {glyph ? <DsIcon name={glyph} size={compact ? 14 : 16} strokeWidth={1.5} /> : Icon ? <Icon size={compact ? 14 : 16} strokeWidth={1.5} /> : null}
    </Button>
  );
}

/* ------------------------------------------------------------------ */
/* FilterList                                                           */
/* ------------------------------------------------------------------ */
/**
 * Vertical single-choice list with an optional count per row, for filters in a sidebar
 * (category, licence). Use SegmentedControl instead for 2-5 short options in a row.
 */
export function FilterList<T extends string>({
  items,
  value,
  onValueChange,
  ariaLabel,
  className,
}: {
  items: { value: T; label: string; count?: number }[];
  value: T;
  onValueChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={ariaLabel} className={cn("flex flex-col gap-0.5", className)}>
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            aria-pressed={active}
            onClick={() => onValueChange(it.value)}
            className={cn(
              "flex h-8 cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-lg)] px-2.5 text-left text-[length:var(--fs-body)] outline-none transition-colors duration-[var(--dur-fast)] focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-[var(--focus-ring)]",
              active ? "bg-[var(--active)] font-medium text-foreground" : "text-muted-foreground hover:bg-[var(--hover)] hover:text-foreground",
            )}
          >
            <span className="truncate">{it.label}</span>
            {it.count !== undefined && <span className="tabular-nums text-faint-foreground">{it.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TextField                                                            */
/* ------------------------------------------------------------------ */
/** Single-line text field in the system fill: label above, fill darkens on focus, no stroke. */
export function TextField({
  label,
  value,
  onValueChange,
  placeholder,
  className,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-[length:var(--fs-caption)] text-muted-foreground">{label}</span>
      <input
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        spellCheck={false}
        className="h-9 w-full rounded-[var(--radius-lg)] bg-secondary px-3 text-[length:var(--fs-body)] text-foreground outline-none transition-colors duration-[var(--dur-fast)] placeholder:text-faint-foreground hover:not-focus:shadow-[inset_0_0_0_1px_var(--border-strong)] focus:bg-[var(--selected)]"
      />
    </label>
  );
}
