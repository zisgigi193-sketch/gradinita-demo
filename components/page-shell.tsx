import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { MotionScope } from "@/components/motion-scope";

/**
 * Învelișul fiecărei pagini. La schimbarea paginii, cea veche se închide
 * într-un cerc și cea nouă se deschide din el, ca la finalul unui desen
 * animat (CSS în globals.css, .page-in / .page-out).
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="relative bg-crem">
        <main id="continut" className="relative min-h-dvh overflow-x-clip">
          <MotionScope>{children}</MotionScope>
        </main>
        <Footer />
      </div>
    </ViewTransition>
  );
}
