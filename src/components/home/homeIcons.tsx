import {
  Cpu,
  FileText,
  Headset,
  Laptop,
  PiggyBank,
  RefreshCw,
  Target,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/config/homepage";

const icons: Record<IconName, LucideIcon> = {
  "piggy-bank": PiggyBank,
  refresh: RefreshCw,
  wrench: Wrench,
  users: Users,
  cpu: Cpu,
  target: Target,
  laptop: Laptop,
  "file-text": FileText,
  truck: Truck,
  headset: Headset,
};

export function HomeIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
