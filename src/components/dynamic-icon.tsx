import {
  Code2,
  Server,
  Database,
  Palette,
  Smartphone,
  Cloud,
  Search,
  Gauge,
  ShieldCheck,
  Layers,
  Wrench,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/** Named icons usable for Services (stored as a string in MongoDB). */
const ICONS: Record<string, LucideIcon> = {
  Code2,
  Server,
  Database,
  Palette,
  Smartphone,
  Cloud,
  Search,
  Gauge,
  ShieldCheck,
  Layers,
  Wrench,
  Sparkles,
};

export function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} />;
}
