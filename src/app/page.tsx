import HeroSection from "@/components/home/HeroSection";
import ResearchAreas from "@/components/home/ResearchAreas";
import FeaturedPublications from "@/components/home/FeaturedPublications";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import TeamPreview from "@/components/home/TeamPreview";
import Partners from "@/components/home/Partners";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ResearchAreas />
      <FeaturedPublications />
      <UpcomingEvents />
      <TeamPreview />
      <Partners />
    </>
  );
}
