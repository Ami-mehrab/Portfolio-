import { PageIntro, ProjectCardView } from '@/components/portfolio/blocks';
import type { ProjectCard } from '@/types/portfolio';

export default function WorkIndex({ projects }: { projects: ProjectCard[] }) {
    return (
        <div className="portfolio-rise mx-auto w-full max-w-5xl px-5 py-16 sm:px-8">
            <PageIntro
                index="Work"
                title="Projects"
                text="Published work, in the order shown here."
            />
            {projects.length === 0 ? (
                <p className="text-stone-500">No published projects yet.</p>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map((project) => (
                        <ProjectCardView key={project.id} project={project} />
                    ))}
                </div>
            )}
        </div>
    );
}
