import DiscussionSection from "./DiscussionSection";
import HeroSection from "./HeroSection";
import ServiceSection from "./ServiceSection";
import WebsitePage from "./WebsitePage";

const LayananPage = () => {
  return (
    <div className="space-y-20">
      <HeroSection />
      <ServiceSection />
      <WebsitePage />
      <DiscussionSection />
    </div>
  );
};

export default LayananPage;
