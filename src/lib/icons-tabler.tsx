"use client";

// ---------------------------------------------------------------------------
// Tabler Icons (filled where available, outline otherwise) for every slot the
// components look up (see icon-context). Glyph data lives in design-system/tabler.ts.
//
//   <IconProvider icons={tablerIcons}>{children}</IconProvider>
//
// Filled glyphs ignore strokeWidth; outline glyphs honour it (components pass 1.5 and
// animate to 2 on hover, so those keep the cue).
// ---------------------------------------------------------------------------

import type { IconComponent, IconComponentProps, IconName } from "@/lib/icon-context";
import { DsIcon } from "@/design-system/icon";
import type { GlyphName } from "@/design-system/tabler";

function tabler(name: GlyphName): IconComponent {
  function TablerIcon({ size = 16, strokeWidth, className }: IconComponentProps) {
    return <DsIcon name={name} size={size} strokeWidth={strokeWidth} className={className} />;
  }
  return TablerIcon;
}

export const tablerIcons: Record<IconName, IconComponent> = {
  "chevron-right": tabler("chevron-right"),
  "chevron-down": tabler("chevron-down"),
  "x": tabler("x"),
  "copy": tabler("copy"),
  "menu": tabler("menu-2"),
  "dot": tabler("point"),
  "monitor": tabler("device-desktop"),
  "sun": tabler("sun"),
  "moon": tabler("moon"),
  "rectangle-horizontal": tabler("rectangle"),
  "circle": tabler("circle"),
  "square": tabler("square"),
  "square-library": tabler("books"),
  "clock": tabler("clock"),
  "star": tabler("star"),
  "settings": tabler("settings"),
  "plus": tabler("plus"),
  "arrow-left": tabler("arrow-left"),
  "arrow-right": tabler("arrow-right"),
  "arrow-up": tabler("arrow-up"),
  "arrow-down": tabler("arrow-down"),
  "search": tabler("search"),
  "loader": tabler("loader-2"),
  "users": tabler("users"),
  "lock": tabler("lock"),
  "mail": tabler("mail"),
  "bell": tabler("bell"),
  "shield": tabler("shield"),
  "palette": tabler("palette"),
  "lightbulb": tabler("bulb"),
  "rocket": tabler("rocket"),
  "heart": tabler("heart"),
  "paintbrush": tabler("brush"),
  "brain": tabler("brain"),
  "globe": tabler("world"),
  "user": tabler("user"),
  "image": tabler("photo"),
  "link": tabler("link"),
  "check": tabler("check"),
  "rotate-ccw": tabler("rotate"),
  "play": tabler("player-play"),
  "pause": tabler("player-pause"),
  "pipette": tabler("color-picker"),
  "home": tabler("home"),
  "message-circle": tabler("message-circle"),
  "inbox": tabler("inbox"),
  "pencil": tabler("pencil"),
  "scaling": tabler("arrows-diagonal"),
  "skip-forward": tabler("player-skip-forward"),
  "corner-down-right": tabler("corner-down-right"),
  "corner-down-left": tabler("corner-down-left"),
  "panel-left": tabler("layout-sidebar"),
  "panel-right": tabler("layout-sidebar-right"),
  "chevrons-up-down": tabler("selector"),
  "more-horizontal": tabler("dots"),
  "more-vertical": tabler("dots-vertical"),
  "calendar": tabler("calendar"),
  "folder": tabler("folder"),
  "sliders-horizontal": tabler("adjustments-horizontal"),
  "info": tabler("info-circle"),
  "circle-alert": tabler("alert-circle"),
  "file": tabler("file"),
  "minus": tabler("minus"),
  "maximize": tabler("arrows-maximize"),
  "minimize": tabler("arrows-minimize"),
  "grip-vertical": tabler("grip-vertical"),
  "tag": tabler("tag"),
  "filter": tabler("filter"),
};
