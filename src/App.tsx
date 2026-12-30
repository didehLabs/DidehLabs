import CaseStudies from "@/components/CaseStudies";
import LegalPage from "@/components/LegalPage";
import CookieNotice from "@/components/CookieNotice";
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
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/case-studies") {
    return (
      <div className="relative z-[2] flex min-h-screen w-full flex-col overflow-x-hidden">
        <Navbar />
        <CaseStudies />
        <CTA />
        <Footer />
        <CookieNotice />
      </div>
    );
  }

  if (path === "/privacy-policy" || path === "/terms") {
    return (
      <div className="relative z-[2] flex min-h-screen w-full flex-col overflow-x-hidden">
        <Navbar />
        <LegalPage />
        <Footer />
        <CookieNotice />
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
      <CookieNotice />
    </div>
  );
};

export default App;
