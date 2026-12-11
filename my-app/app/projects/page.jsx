"use client"

import ProjectsHero from "@/components/projects/ProjectsHero";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectPhilosophy from "@/components/projects/ProjectPhilosophy";
import ProjectsCTA from "@/components/projects/ProjectsCTA";
import { featuredProjects, otherProjects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// export const metadata = {
//   title: "Projects — Creatrix",
//   description:
//     "Selected work from Creatrix Studio: Creatrix Pulse, Sahayak AI, Cedar Vale Hotel and Ashvathha.",
// };

export default function ProjectsPage() {
  const metadata = {
  title: "Projects — Creatrix",
  description:
    "Selected work from Creatrix Studio: Creatrix Pulse, Sahayak AI, Cedar Vale Hotel and Ashvathha.",
}
  const [pulse, sahayak] = featuredProjects;
  return (
    <main className="relative overflow-x-clip bg-bg">
      <Navbar/>
      <ProjectsHero />
      <FeaturedProject project={pulse} variant="flagship" />
      <FeaturedProject project={sahayak} variant="split" />
      <ProjectGrid data={otherProjects} />
      <ProjectPhilosophy />
      <ProjectsCTA />
      <Footer/>
    </main>
  );
}
