import {
  BookOpen,
  FlaskConical,
  Heart,
  Moon,
  Music,
  ShieldCheck,
  Sparkles,
  Sun,
  Utensils,
  Volleyball,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MAP: Record<string, LucideIcon> = {
  sun: Sun,
  book: BookOpen,
  flask: FlaskConical,
  ball: Volleyball,
  plate: Utensils,
  moon: Moon,
  music: Music,
  shield: ShieldCheck,
  heart: Heart,
  sparkles: Sparkles,
};

/** Iconiță după nume, din textele din lib/content.ts. „firefly” e Licu în miniatură. */
export function Icon({ name, className }: { name: string; className?: string }) {
  if (name === "firefly") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-6", className)}>
        <circle cx="12" cy="15" r="7" fill="#ffd24a" opacity="0.35" />
        <ellipse cx="12" cy="15.5" rx="4.5" ry="4" fill="#ffd24a" />
        <circle cx="12" cy="9" r="4.2" fill="currentColor" />
        <path d="M10 5.5 L8 2.5 M14 5.5 L16 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  const Cmp = MAP[name] ?? Sparkles;
  return <Cmp aria-hidden="true" className={cn("size-6", className)} strokeWidth={2.4} />;
}
