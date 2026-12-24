import {
  Blocks,
  CalendarCheck,
  Files,
  LayoutTemplate,
  LifeBuoy,
  MessagesSquare,
  MousePointerClick,
  Palette,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/** Shared icon map for services and reasons, keyed by the strings in `services.ts`. */
const ICONS: Record<string, LucideIcon> = {
  layout: LayoutTemplate,
  "mouse-pointer-click": MousePointerClick,
  files: Files,
  "refresh-cw": RefreshCw,
  "shopping-bag": ShoppingBag,
  "calendar-check": CalendarCheck,
  "life-buoy": LifeBuoy,
  blocks: Blocks,
  palette: Palette,
  smartphone: Smartphone,
  wrench: Wrench,
  "messages-square": MessagesSquare,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? LayoutTemplate;
  return <Icon aria-hidden className={className} />;
}
