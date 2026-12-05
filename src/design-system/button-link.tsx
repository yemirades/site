"use client";

import { Button } from "@/components/ui/button";

/**
 * A link that looks like a Button. Client component on purpose: Button's
 * asChild needs the <a> to be created on the client, and an element passed in
 * from a server component does not survive hydration.
 */
export function ButtonLink({
  href,
  label,
  variant = "primary",
  size,
}: {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
  size?: "default" | "compact";
}) {
  return (
    <Button variant={variant} size={size} asChild>
      <a href={href}>{label}</a>
    </Button>
  );
}
