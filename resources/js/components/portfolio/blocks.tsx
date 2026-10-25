import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import { contact } from '@/routes';
import type { ProjectCard, ServiceItem } from '@/types/portfolio';

export function ProjectCardView({
    project,
    priority = false,
}: {
    project: ProjectCard;
    priority?: boolean;
}) {
    return (
        <Link
            href={project.href}
            className="group block transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--portfolio-accent)]"
        >
            <div>
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-neutral-100 dark:bg-white/5">
                    {project.coverUrl && (
                        <img
                            src={project.coverUrl}
                            alt=""
                            className="absolute inset-0 size-full object-cover"
                            loading={priority ? 'eager' : 'lazy'}
                        />
                    )}
                </div>
                <h3 className="mt-4 text-lg leading-snug font-medium">
                    {project.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                    {(project.technologies.length > 0
                        ? project.technologies.slice(0, 2)
                        : [project.client, project.year?.toString()]
                    )
                        .filter((tag): tag is string => Boolean(tag))
                        .map((tag) => (
                            <li
                                key={tag}
                                className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600 dark:border-white/15 dark:text-neutral-300"
                            >
                                {tag}
                            </li>
                        ))}
                </ul>
            </div>
        </Link>
    );
}

export function SectionHeading({
    index,
    title,
    text,
    className,
}: {
    index: string;
    title: string;
    text?: string;
    className?: string;
}) {
    return (
        <div className={cn('mb-8 max-w-2xl', className)}>
            <p className="text-sm font-medium text-[var(--portfolio-accent)]">
                {index}
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-4xl">
                {title}
            </h2>
            {text && (
                <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
                    {text}
                </p>
            )}
        </div>
    );
}

export function PageIntro({
    index,
    title,
    text,
}: {
    index: string;
    title: string;
    text?: string;
}) {
    return (
        <header className="mb-10 max-w-2xl border-b border-neutral-200 pb-6 dark:border-white/10">
            <p className="text-sm text-neutral-500">{index}</p>
            <h1 className="mt-1 text-3xl font-medium tracking-tight md:text-4xl">
                {title}
            </h1>
            {text && (
                <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
                    {text}
                </p>
            )}
        </header>
    );
}

export function ServiceList({ services }: { services: ServiceItem[] }) {
    if (services.length === 0) {
        return (
            <p className="text-neutral-500">
                Services will appear here once they are published.
            </p>
        );
    }

    return (
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
                const tones = [
                    'border-[#b7d4c4] bg-[#e5f2ea]',
                    'border-[#e4d5b8] bg-[#fbf6ec]',
                    'border-[#c5d4e0] bg-[#eef3f7]',
                ];

                return (
                <li
                    key={service.id}
                    className="portfolio-panel"
                    style={{ animationDelay: `${index * 90}ms` }}
                >
                    <article className={`flex h-full flex-col rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5 ${tones[index % tones.length]}`}>
                        <p className="text-sm font-medium text-neutral-400">
                            {String(index + 1).padStart(2, '0')}
                        </p>
                        <h3 className="mt-3 text-xl font-semibold tracking-tight">
                            {service.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                            {service.summary}
                        </p>
                        <Link
                            href={contact()}
                            className="mt-5 inline-flex w-fit text-sm font-medium underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
                        >
                            Discuss this
                        </Link>
                    </article>
                </li>
                );
            })}
        </ol>
    );
}

export function Prose({ text }: { text: string | null }) {
    if (!text) {
        return null;
    }

    const paragraphs = text.split(/\n{2,}/);

    return (
        <div className="space-y-5">
            {paragraphs.map((paragraph, index) => (
                <p
                    key={`${index}-${paragraph.slice(0, 24)}`}
                    className="text-base leading-7 text-pretty text-neutral-700 dark:text-neutral-300"
                >
                    {paragraph}
                </p>
            ))}
        </div>
    );
}
