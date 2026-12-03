import { FriendCard } from "@/components/home/friends";
import { MagicText } from "@/components/magic-text";
import { FRIENDS } from "@/lib/content";

/** Prietenii lui Licu: supereroi, prințese, animăluțe, roboți. Fiecare crește o putere. */
export function FriendsSection() {
  return (
    <section aria-labelledby="prieteni-titlu" className="relative overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="absolute top-20 -left-40 size-[30rem] rounded-full bg-roz-soft/50 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-40 bottom-10 size-[34rem] rounded-full bg-cer-soft/70 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="type-label text-roz">
            Prietenii lui Licu
          </p>
          <MagicText as="h2" text="Fiecare erou are o putere. Și copilul tău are șase." className="type-h2 mt-3 text-noapte" />
          <p data-reveal className="type-lead mt-5 text-cerneala/75">
            Supereroi, prințese, dinozauri și roboți: personajele noastre îi însoțesc pe copii prin toate ariile de dezvoltare. Întoarce
            cartonașele și vezi ce crește în fiecare zi.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FRIENDS.map((f, i) => (
            <FriendCard key={f.id} friend={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
