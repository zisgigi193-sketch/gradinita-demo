import { Faq } from "@/components/faq";
import { DaySky } from "@/components/home/day-sky";
import { FriendsSection } from "@/components/home/friends-section";
import { Growth } from "@/components/home/growth";
import { Hero } from "@/components/home/hero";
import { Programs } from "@/components/home/programs";
import { SafeHaven } from "@/components/home/safe-haven";
import { ToyChest } from "@/components/home/toy-chest";
import { Welcome } from "@/components/home/welcome";
import { PageShell } from "@/components/page-shell";
import { Tape } from "@/components/tape";
import { VisitCta } from "@/components/visit-cta";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Welcome />
      <Tape className="mt-6" />
      <FriendsSection />
      <DaySky />
      <Growth />
      <Tape tone="violet" tilt={2} reverse words={["Curaj", "Prietenie", "Curiozitate", "Logică", "Povești", "Imaginație", "Bunătate"]} />
      <ToyChest />
      <Programs />
      <SafeHaven />
      <Faq />
      <VisitCta />
    </PageShell>
  );
}
