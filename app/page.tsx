import { Header } from "./components/Header";
import { AboutSection } from "./components/AboutSection";
import { ProjectSection } from "./components/ProjectSection";
import { TeamSection } from "./components/TeamSection";
import  WebsiteBar  from "./components/Reklama";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <AboutSection />
      <ProjectSection />
      <TeamSection />
      <WebsiteBar/>
      <Footer />
    </main>
  );
}


