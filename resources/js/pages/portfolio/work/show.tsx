import { Link } from '@inertiajs/react';
import { Prose } from '@/components/portfolio/blocks';
import { index as work } from '@/routes/work';
import type { ProjectPage } from '@/types/portfolio';

export default function WorkShow({ project }: { project: ProjectPage }) {
    return (
        <article className="portfolio-rise mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
            <Link
                href={work()}
                className="text-sm text-stone-500 underline-offset-4 hover:underline"
            >
                All work
            </Link>
            <p className="mt-8 text-sm text-neutral-500">
                {[project.client, project.year].filter(Boolean).join(' · ')}
            </p>
            <h1 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
                {project.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
                {project.summary}
            </p>
            {project.coverUrl && (
                <img
                    src={project.coverUrl}
                    alt=""
                    className="mt-10 aspect-[16/10] w-full rounded-2xl object-cover"
                />
            )}
            <div className="mt-10">
                <Prose text={project.body} />
            </div>
            {project.technologies.length > 0 && (
                <ul className="mt-10 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <li
                            key={technology}
                            className="rounded-full border border-black/10 px-3 py-1 text-sm dark:border-white/15"
                        >
                            {technology}
                        </li>
                    ))}
                </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-4 text-sm">
                {project.projectUrl && (
                    <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4"
                    >
                        Visit project
                    </a>
                )}
                {project.sourceUrl && (
                    <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4"
                    >
                        View source
                    </a>
                )}
            </div>
        </article>
    );
}
