import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl bg-bg text-text  mx-auto px-6 pt-24 pb-24 scroll-mt-20">
      <h2 className="text-3xl font-semibold text-center mb-12">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}