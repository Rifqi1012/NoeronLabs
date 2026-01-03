import AboutSection from "./AboutSection";
import ConsultationSection from "./ConsultationSection";
import HeroSection from "./HeroSection";
import VisionMissionPage from "./VisionMissionPage";

const HomePages = () => {
  return (
    <div className="space-y-20">
      <HeroSection />
      <AboutSection />
      <VisionMissionPage />
      <ConsultationSection />
    </div>
  );
};

export default HomePages;
