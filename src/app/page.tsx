import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import TechStack from "@/components/TechStack";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";


export default function Home() {
  return (
      <>
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <TechStack />
        <ProjectsSection />
        <ContactSection />
      </>
  );
}
