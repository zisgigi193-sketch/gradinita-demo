import Link from "next/link";
import { Licu } from "@/components/characters/licu";
import { Fireflies } from "@/components/fireflies";
import { Stars } from "@/components/stars";

export default function NotFound() {
  return (
    <main className="sky-night relative grid min-h-dvh place-items-center overflow-hidden px-5 text-center text-white">
      <Stars count={80} seed={404} />
      <Fireflies count={40} />
      <div className="relative">
        <Licu className="float mx-auto w-40" uid="nf-licu" />
        <h1 className="type-h1 mt-6">Ups, ne-am rătăcit!</h1>
        <p className="type-lead mx-auto mt-4 max-w-md text-white/80">
          Pagina asta nu există. Dar nu-i nimic: Licu aprinde felinarul și te duce înapoi acasă.
        </p>
        <Link href="/" className="btn btn-aur mt-8">
          Înapoi acasă
        </Link>
      </div>
    </main>
  );
}
