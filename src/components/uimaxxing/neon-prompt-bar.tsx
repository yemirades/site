"use client";

import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react/ssr";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type NeonPromptBarProps = {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

/**
 * UImaxxing's Neon Prompt Bar adapted as Qarip's live catalog search.
 * The original aurora rim stays local to this component; its surfaces,
 * typography, focus state and controls come from the Fluid design system.
 */
export function NeonPromptBar({
  value,
  onValueChange,
  placeholder = "Қаріптерді іздеу",
  className,
}: NeonPromptBarProps) {
  return (
    <search className={cn("qfonts-neon-prompt", className)}>
      <span aria-hidden="true" className="qfonts-neon-prompt-glow" />
      <div className="qfonts-neon-prompt-shell">
        <MagnifyingGlassIcon aria-hidden="true" className="qfonts-neon-prompt-icon" />
        <Input
          size="compact"
          type="search"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
          className="qfonts-neon-prompt-input"
        />
        {value ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-compact"
            aria-label="Іздеуді тазалау"
            onClick={() => onValueChange("")}
            className="qfonts-neon-prompt-clear"
          >
            <XIcon aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </search>
  );
}
