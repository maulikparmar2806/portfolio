import Typewriter from "@/components/Typewriter";
import ContactSection from "@/components/ContactSection";
import HeroOrbit from "@/components/HeroOrbit";
import TechMarquee from "@/components/TechMarquee";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import StackSection from "@/components/StackSection";
import EducationSection from "@/components/EducationSection";
import HeroTerminal from "@/components/HeroTerminal";
import Footer from "@/components/Footer";
import ClientLoaderWrapper from "@/components/ClientLoaderWrapper";
import SectionLink from "@/components/SectionLink";
import { CONTACT, RESUME } from "@/lib/portfolio";

export default function Home() {
  return (
    <ClientLoaderWrapper>
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex w-full min-h-screen flex-col-reverse lg:flex-row items-center justify-center gap-12 pt-28 pb-20 overflow-hidden">
        <div className="w-full min-w-0 lg:w-auto flex-1 space-y-6 mt-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-semibold text-primary uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-dot-breathe" aria-hidden="true" />
            {CONTACT.availability}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-white mb-4">
            <Typewriter
              segments={[
                { text: "Transforming Complex Ideas into" },
                { text: "Production-Ready Code.", className: "text-gradient ml-2" }
              ]}
              speed={50}
            />
          </h1>
          <p className="text-base md:text-lg text-text-secondary max-w-xl leading-relaxed">
            Hi, I&apos;m Maulik. I build scalable backend systems, resilient cloud infrastructure, and automated DevOps workflows that keep modern applications fast, secure, and reliable.
          </p>
          <div className="flex flex-nowrap items-center gap-2.5 pt-2 sm:flex-wrap sm:gap-3.5">
            <a
              href={RESUME.href}
              download={RESUME.fileName}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-emerald-500/45 sm:gap-2.5 sm:px-6 sm:py-3 sm:text-sm"
            >
              <svg className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16" />
              </svg>
              <span className="relative z-10">Download Resume</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </a>
            <SectionLink
              section="projects"
              className="group inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-400 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>View Work</span>
              <svg className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M7 17 17 7M8 7h9v9" />
              </svg>
            </SectionLink>
          </div>
          <div className="pt-4">
            <HeroTerminal />
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center relative animate-in fade-in zoom-in duration-1000 mt-10 lg:-mt-12">
          <HeroOrbit />
        </div>
      </section>

      <TechMarquee />

      <AboutSection />

      <ServicesSection />

      <StackSection />

      <ExperienceSection />

      <ProjectsSection />

      <EducationSection />

      <ContactSection />

      <Footer />
    </main>
    </ClientLoaderWrapper>
  );
}
