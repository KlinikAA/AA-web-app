import HeroSection from "@/components/home/HeroSection";
import AboutPreview from "@/components/home/AboutPreview";
import ResearchAreas from "@/components/home/ResearchAreas";
import TeamPreview from "@/components/home/TeamPreview";
import NewsPreview from "@/components/home/NewsPreview";
import Statistics from "@/components/home/Statistics";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import Partners from "@/components/home/Partners";
import CTASection from "@/components/home/CTASection";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ResearchAreas />
      <Statistics />
      <TeamPreview />
      <Testimonials />
      <UpcomingEvents />
      <NewsPreview />
      <Newsletter />
      <Partners />
      <CTASection />
    </>
  );
}
