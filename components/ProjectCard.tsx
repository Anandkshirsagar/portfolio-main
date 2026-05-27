type Props = {
    project: {
        title: string;
        description: string;
        tech: string[];
        live?: string;
        github?: string;
    };
};

export default function ProjectCard({ project }: Props) {
    return (
        <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition hover:-translate-y-1">
            <h3 className="text-xl font-semibold">{project.title}</h3>

            <p className="text-muted mt-2">{project.description}</p>

            <div className="flex gap-2 flex-wrap mt-3">
                {project.tech.map((tech) => (
                    <span key={tech} className="text-xs bg-tag text-tagText border border-tagBorder px-2 py-1 rounded-full">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="flex gap-4 mt-4 text-sm">
                {project.live ? (
                    <a href={project.live} target="_blank">Live →</a>
                ) : (
                    <span className="text-muted cursor-not-allowed">
                        Case Study →
                    </span>
                )}
            </div>
        </div>
    );
}