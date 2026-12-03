import { cn } from "@/lib/utils";

/**
 * Margine de nori pufoși, pusă între secțiuni (de exemplu între cerul de
 * noapte și pagina de zi). `flip` o întoarce pentru marginea de sus.
 */
export function CloudEdge({ color = "var(--crem)", flip, className }: { color?: string; flip?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-[60px] w-full md:h-[110px]", flip && "rotate-180", className)}
    >
      <path
        fill={color}
        d="M0 120 L0 78 C40 40 110 40 140 70 C160 20 250 10 290 60 C320 30 380 30 400 66 C440 14 540 8 580 58 C610 36 660 36 690 62 C730 10 830 6 870 56 C900 30 960 30 990 64 C1030 16 1120 12 1160 60 C1190 36 1250 34 1280 62 C1320 22 1400 26 1440 66 L1440 120 Z"
      />
      <path
        fill={color}
        opacity="0.55"
        d="M0 120 L0 60 C60 20 120 30 170 56 C220 0 330 4 360 46 C420 4 500 10 520 50 C580 0 700 0 730 46 C790 6 880 10 910 48 C970 0 1080 4 1110 46 C1170 6 1260 10 1290 48 C1340 14 1410 18 1440 44 L1440 120 Z"
      />
    </svg>
  );
}
