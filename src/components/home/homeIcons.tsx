import {
  CalendarRange,
  CircleCheck,
  ClipboardList,
  Clock,
  FileText,
  Headset,
  IndianRupee,
  Settings2,
  TrendingUp,
  Truck,
  UserPlus,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/config/homepage";

const icons: Record<IconName, LucideIcon> = {
  rupee: IndianRupee,
  "user-plus": UserPlus,
  settings: Settings2,
  calendar: CalendarRange,
  headset: Headset,
  truck: Truck,
  clipboard: ClipboardList,
  "file-text": FileText,
  check: CircleCheck,
  clock: Clock,
  wrench: Wrench,
  "trending-up": TrendingUp,
};

export function HomeIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
