import {
  Plane,
  Ticket,
  Home,
  Laptop,
  Smartphone,
  Wallet,
  Monitor,
  Sparkles,
  PartyPopper,
  ShieldCheck,
  Zap,
  Users,
  Headset,
  Globe,
  Award,
  Heart,
  Lightbulb,
  Target,
  CheckCircle2,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/data";

const map: Record<IconName, LucideIcon> = {
  plane: Plane,
  ticket: Ticket,
  home: Home,
  laptop: Laptop,
  smartphone: Smartphone,
  wallet: Wallet,
  monitor: Monitor,
  sparkles: Sparkles,
  partyPopper: PartyPopper,
  shield: ShieldCheck,
  zap: Zap,
  users: Users,
  headset: Headset,
  globe: Globe,
  award: Award,
  heart: Heart,
  lightbulb: Lightbulb,
  target: Target,
  checkCircle: CheckCircle2,
  cpu: Cpu,
};

interface IconProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth = 1.75 }: IconProps) {
  const Cmp = map[name];
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
