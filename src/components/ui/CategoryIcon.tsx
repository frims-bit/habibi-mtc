import {
  Armchair,
  Briefcase,
  Droplets,
  Flame,
  Lamp,
  Monitor,
  Plug,
  Refrigerator,
  Snowflake,
  Tv,
  WashingMachine,
  Wind,
  Zap,
} from "lucide-react";
import type { Category } from "@/types/catalog";

interface CategoryIconProps {
  name: Category["iconName"];
  className?: string;
}

export function CategoryIcon({ name, className }: CategoryIconProps) {
  switch (name) {
    case "Refrigerator":
      return <Refrigerator className={className} />;
    case "Snowflake":
      return <Snowflake className={className} />;
    case "Flame":
      return <Flame className={className} />;
    case "WashingMachine":
      return <WashingMachine className={className} />;
    case "Wind":
      return <Wind className={className} />;
    case "Tv":
      return <Tv className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Plug":
      return <Plug className={className} />;
    case "Armchair":
      return <Armchair className={className} />;
    case "Lamp":
      return <Lamp className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Monitor":
      return <Monitor className={className} />;
    default:
      return <Refrigerator className={className} />;
  }
}
