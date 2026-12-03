import { Licu } from "@/components/characters/licu";
import { cn } from "@/lib/utils";

/** Sigla: Licu mic + numele, cu „grădiniță & after-school” dedesubt. */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <Licu className="h-11 w-11 shrink-0" wave={false} uid="logo-licu" title="Licurici" />
      <span className="flex flex-col leading-none">
        <span
          className={cn("font-display text-[1.65rem] font-extrabold tracking-tight", light ? "text-white" : "text-noapte")}
          style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
        >
          Licurici
        </span>
        <span className={cn("mt-0.5 text-[0.62rem] font-black tracking-[0.16em] uppercase", light ? "text-aur" : "text-violet")}>
          grădiniță & after-school
        </span>
      </span>
    </span>
  );
}
