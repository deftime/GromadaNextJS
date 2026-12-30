import { Suspense } from "react";

import { TopSection } from "@/sections/TopSection";
import { AboutSection } from "@/sections/AboutSection";
import { TeamSection } from "@/sections/TeamSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { OfficesSection } from "@/sections/OfficesSection";
import { ContactsSection } from "@/sections/ContactsSection";
import { SkeletonTeam, SkeletonServices, SkeletonAbout } from "@/components/Skeletons";

export default function Home() {
  return (
    <>
      <TopSection />
      <Suspense fallback={<SkeletonAbout />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<SkeletonTeam />}>
        <TeamSection />
      </Suspense>
      <Suspense fallback={<SkeletonServices />}>
        <ServicesSection />
      </Suspense>
      <OfficesSection />
      <ContactsSection />
    </>
  );
}
