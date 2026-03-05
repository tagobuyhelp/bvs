import Header from "../components/home/Header";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import PillarsSection from "../components/home/PillarsSection";
import ZonesSection from "../components/home/ZonesSection";
import ProgramsSection from "../components/home/ProgramsSection";
import AdmissionsSection from "../components/home/AdmissionsSection";
import GallerySection from "../components/home/GallerySection";
import ContactSection from "../components/home/ContactSection";
import SiteFooter from "../components/home/SiteFooter";
import BottomCtaBar from "../components/home/BottomCtaBar";
import FloatingActions from "../components/home/FloatingActions";

export default function Home() {
  return (
    <main className="min-h-screen bg-white pb-24 md:pb-0">
      <Header />
      <div className="sticky top-[100px] z-40 border-b border-secondary/10 bg-white/95 px-4 py-2 shadow-sm md:hidden">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <a
            href="#home"
            className="whitespace-nowrap rounded-full bg-primary/10 px-3 py-1 font-medium text-primary shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            Home
          </a>
          <a
            href="#about"
            className="whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 font-medium text-darkText/80 shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            About
          </a>
          <a
            href="#pillars"
            className="whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 font-medium text-darkText/80 shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            Pillars
          </a>
          <a
            href="#zones"
            className="whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 font-medium text-darkText/80 shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            Zones
          </a>
          <a
            href="#programs"
            className="whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 font-medium text-darkText/80 shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            Programs
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 font-medium text-darkText/80 shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            Gallery
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 font-medium text-darkText/80 shadow-sm transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
          >
            Contact
          </a>
        </div>
      </div>
      <HeroSection />
      <AboutSection />
      <PillarsSection />
      <ZonesSection />
      <ProgramsSection />
      <AdmissionsSection />
      <GallerySection />
      <ContactSection />
      <SiteFooter />
      <BottomCtaBar />
      <FloatingActions />
    </main>
  );
}
