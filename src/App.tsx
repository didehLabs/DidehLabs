import CaseStudies from "@/components/CaseStudies";
import {
  Navbar,
  Hero,
  Marquee,
  Process,
  Services,
  ValuesStrip,
  About,
  PeopleBand,
  BrandStory,
  Legacy,
  WhoWeHelp,
  FAQ,
  CTA,
  Footer,
  SEO,
} from "@/components";

const App = () => {
  if (window.location.pathname.replace(/\/+$/, "") === "/case-studies") {
    return (
      <div className="relative z-[2] flex min-h-screen w-full flex-col overflow-x-hidden">
        <Navbar />
        <CaseStudies />
        <CTA />
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative z-[2] flex min-h-screen w-full flex-col overflow-x-hidden">
      <SEO title="didehLabs | Technology. Systems. Transformation." />
      <div className="noise-overlay" aria-hidden />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <WhoWeHelp />
        <Process />
        <Services />
        <ValuesStrip />
        <About />
        <PeopleBand />
        <BrandStory />
        <Legacy />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
