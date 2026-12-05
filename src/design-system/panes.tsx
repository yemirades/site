"use client";

/*
 * Mirat DS — text panes and preset select (converter / text-tool pattern).
 *   TextPane      large text surface with a header: label + counter, or label + copy action
 *   PresetSelect  tall select for long text samples: chevron in the corner, multi-line options
 * Tokens only (tokens.css). Behaviour notes are in CONTROLS.md.
 */

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { DsIcon } from "./icon";

/* ------------------------------------------------------------------ */
/* TextPane                                                             */
/* ------------------------------------------------------------------ */
const fmt = (n: number) => n.toLocaleString("ru-RU");

export function TextPane({
  label,
  value,
  onValueChange,
  placeholder,
  readOnly = false,
  maxLength,
  copyable = false,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  minHeight = 360,
  disabled,
  className,
}: {
  label: string;
  value: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Output pane: not editable. Pair with `copyable`. */
  readOnly?: boolean;
  /** Shows "n / max" in the header of an editable pane and enforces the limit. */
  maxLength?: number;
  /** Shows a copy action in the header. Disabled while the pane is empty. */
  copyable?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  minHeight?: number;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return; // clipboard blocked: no false "copied"
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div
      style={{ minHeight }}
      className={cn(
        "flex flex-col gap-6 rounded-[var(--radius-panel)] bg-card p-6 transition-shadow duration-[var(--dur-fast)]",
        "focus-within:bg-secondary",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <div className="flex min-h-6 items-center justify-between gap-4 text-[length:var(--fs-body)] leading-[var(--lh-body)] text-muted-foreground">
        <label htmlFor={id}>{label}</label>
        {maxLength !== undefined && !readOnly ? (
          <span className="tabular-nums">
            {fmt(value.length)} / {fmt(maxLength)}
          </span>
        ) : copyable ? (
          <button
            type="button"
            onClick={copy}
            disabled={!value}
            className={cn(
              "-mr-1.5 flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] px-1.5 py-0.5 transition-colors duration-[var(--dur-fast)]",
              value ? "hover:bg-[var(--hover)] hover:text-foreground" : "cursor-default text-faint-foreground",
            )}
          >
            {copied ? copiedLabel : copyLabel}
            <DsIcon name={copied ? "check" : "copy"} size={16} />
          </button>
        ) : null}
      </div>
      <textarea
        id={id}
        value={value}
        readOnly={readOnly}
        disabled={disabled}
        maxLength={maxLength}
        placeholder={placeholder}
        spellCheck={false}
        onChange={(e) => onValueChange?.(e.target.value)}
        className="min-h-0 w-full flex-1 resize-none bg-transparent text-[length:clamp(24px,2.4vw,32px)] leading-[1.2] tracking-[-0.02em] text-foreground outline-none placeholder:text-faint-foreground focus-visible:outline-none"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PresetSelect                                                         */
/* ------------------------------------------------------------------ */
export type PresetOption = string | { value: string; label: string };

export function PresetSelect({
  value,
  onValueChange,
  options,
  placeholder = "Select",
  ariaLabel,
  className,
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: PresetOption[];
  placeholder?: string;
  ariaLabel: string;
  className?: string;
}) {
  const id = useId();
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const selected = items.findIndex((i) => i.value === value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function openMenu() {
    setActive(Math.max(selected, 0));
    setOpen(true);
  }
  function choose(i: number) {
    onValueChange(items[i].value);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + items.length) % items.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(items.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
        className={cn(
          "relative min-h-[120px] w-full cursor-pointer rounded-[var(--radius-panel)] bg-[var(--surface-1)] p-6 pr-16 text-left text-[length:var(--ds-fs-h3)] leading-[1.25] tracking-[-0.02em] text-foreground outline-none transition-[background-color,box-shadow] duration-[var(--dur-fast)]",
          "hover:bg-[var(--surface-2)] focus-visible:bg-[var(--surface-2)]",
          open && "bg-[var(--surface-2)]",
        )}
      >
        <span className={cn(selected < 0 && "text-faint-foreground")}>{selected >= 0 ? items[selected].label : placeholder}</span>
        <span
          aria-hidden
          className={cn(
            "absolute right-3 top-3 flex size-10 items-center justify-center rounded-[var(--radius-lg)] text-foreground transition-colors duration-[var(--dur-fast)]",
            open && "bg-[var(--tint)]",
          )}
        >
          <DsIcon name={open ? "chevron-up" : "chevron-down"} size={22} />
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            data-lenis-prevent
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99, transition: { duration: 0.12 } }}
            transition={{ type: "spring", duration: 0.16, bounce: 0 }}
            style={{ transformOrigin: "top", zIndex: "var(--z-popover)" as unknown as number }}
            className="absolute left-0 right-0 top-[calc(100%+8px)] max-h-80 overflow-auto rounded-[var(--radius-panel)] bg-popover p-2 shadow-surface-5"
          >
            {items.map((it, i) => (
              <li
                key={it.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === selected}
                onMouseDown={(e) => e.preventDefault()}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(i)}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-2xl)] px-4 py-3 text-[length:var(--ds-fs-body)] leading-snug text-foreground transition-colors duration-[var(--dur-fast)]",
                  i === active && "bg-[var(--card)]",
                  i === selected && "font-medium",
                )}
              >
                {it.label}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TextareaSelect                                                       */
/* ------------------------------------------------------------------ */
/** Compact textarea with a dropdown of ready-made values: type your own text or pick a preset from the chevron menu. */
export function TextareaSelect({
  value,
  onValueChange,
  options,
  placeholder,
  ariaLabel,
  rows = 3,
  className,
}: {
  value: string;
  onValueChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  ariaLabel: string;
  rows?: number;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  function choose(i: number) {
    onValueChange(options[i]);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (e.key === "ArrowDown" && e.altKey) {
        e.preventDefault();
        setActive(Math.max(options.indexOf(value), 0));
        setOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + options.length) % options.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={root} className={cn("relative", className)}>
      <div className="rounded-[var(--radius-lg)] bg-secondary transition-colors duration-[var(--dur-fast)] focus-within:bg-[var(--selected)]">
        <textarea
          value={value}
          rows={rows}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label={ariaLabel}
          spellCheck={false}
          className="block w-full resize-none bg-transparent py-2.5 pl-3 pr-11 text-[length:var(--fs-body)] leading-[var(--lh-body)] text-foreground outline-none placeholder:text-faint-foreground focus-visible:outline-none"
        />
        <button
          type="button"
          aria-label="Үлгілер тізімі"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          onClick={() => {
            setActive(Math.max(options.indexOf(value), 0));
            setOpen((v) => !v);
          }}
          className={cn(
            "absolute right-1 top-1 flex size-8 cursor-pointer items-center justify-center rounded-[var(--radius-md)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:bg-[var(--hover)] hover:text-foreground",
            open && "bg-[var(--tint)] text-foreground",
          )}
        >
          <DsIcon name={open ? "chevron-up" : "chevron-down"} size={18} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            data-lenis-prevent
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99, transition: { duration: 0.12 } }}
            transition={{ type: "spring", duration: 0.16, bounce: 0 }}
            style={{ transformOrigin: "top", zIndex: "var(--z-popover)" as unknown as number }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] max-h-72 overflow-auto rounded-[var(--radius-xl)] bg-popover p-1.5 shadow-surface-5"
          >
            {options.map((o, i) => (
              <li
                key={o}
                role="option"
                aria-selected={o === value}
                onMouseDown={(e) => e.preventDefault()}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(i)}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-lg)] px-3 py-2 text-[length:var(--fs-body)] leading-snug text-foreground transition-colors duration-[var(--dur-fast)]",
                  i === active && "bg-[var(--card)]",
                  o === value && "font-medium",
                )}
              >
                {o}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
