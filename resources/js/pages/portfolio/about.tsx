import { Link, usePage } from '@inertiajs/react';
import { PageIntro, Prose, SectionHeading } from '@/components/portfolio/blocks';
import { contact } from '@/routes';
import type {
    EducationItem,
    ExperienceItem,
    ProfileContent,
    SkillGroup,
} from '@/types/portfolio';

export default function About({
    profile,
    experiences,
    education,
    skillGroups,
}: {
    profile: ProfileContent;
    experiences: ExperienceItem[];
    education: EducationItem[];
    skillGroups: SkillGroup[];
}) {
    const { portfolio } = usePage().props;

    return (
        <div className="portfolio-rise mx-auto w-full max-w-5xl px-5 py-16 sm:px-8">
            <PageIntro
                index="About"
                title={profile.fullName}
                text={`${profile.roleTitle}${profile.location ? ` · ${profile.location}` : ''}`}
            />

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                    {profile.portraitUrl ? (
                        <img
                            src={profile.portraitUrl}
                            alt={profile.fullName}
                            className="aspect-[4/5] w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[4/5] items-center justify-center bg-neutral-200 text-4xl text-neutral-500 dark:bg-white/5">
                            {profile.fullName.slice(0, 1)}
                        </div>
                    )}
                    <div className="mt-6 flex flex-wrap gap-3 text-sm">
                        {profile.resumeUrl && (
                            <a
                                href={profile.resumeUrl}
                                className="underline decoration-[var(--portfolio-accent)] underline-offset-4"
                            >
                                Download résumé
                            </a>
                        )}
                        <Link
                            href={contact()}
                            className="underline underline-offset-4"
                        >
                            Get in touch
                        </Link>
                    </div>
                    {portfolio.contactEmail && (
                        <p className="mt-4 text-sm text-stone-500">
                            {portfolio.contactEmail}
                        </p>
                    )}
                </div>
                <Prose text={profile.about} />
            </div>

            {experiences.length > 0 && (
                <section className="mt-20">
                    <SectionHeading
                        index="Experience"
                        title="Where I have worked"
                    />
                    <ol className="divide-y divide-black/10 dark:divide-white/10">
                        {experiences.map((experience) => (
                            <li key={experience.id} className="py-6">
                                <p className="text-sm text-stone-500">
                                    {experience.start}
                                    {experience.end
                                        ? ` — ${experience.end}`
                                        : ''}
                                    {experience.location
                                        ? ` · ${experience.location}`
                                        : ''}
                                </p>
                                <h2 className="mt-1 text-xl">
                                    {experience.role}, {experience.company}
                                </h2>
                                {experience.summary && (
                                    <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600 dark:text-stone-300">
                                        {experience.summary}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ol>
                </section>
            )}

            {education.length > 0 && (
                <section className="mt-16">
                    <SectionHeading index="Education" title="Study" />
                    <ul className="grid gap-4 md:grid-cols-2">
                        {education.map((item) => (
                            <li
                                key={item.id}
                                className="border border-neutral-200 p-5 dark:border-white/10"
                            >
                                <p className="text-sm text-stone-500">
                                    {item.startYear}
                                    {item.endYear ? ` — ${item.endYear}` : ''}
                                </p>
                                <h2 className="mt-2 text-xl font-medium tracking-tight">
                                    {item.school}
                                </h2>
                                <p className="mt-2">{item.credential}</p>
                                {item.summary && (
                                    <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-300">
                                        {item.summary}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {skillGroups.length > 0 && (
                <section className="mt-16">
                    <SectionHeading index="Practice" title="Skills" />
                    <div className="grid gap-8 md:grid-cols-3">
                        {skillGroups.map((group) => (
                            <div key={group.name}>
                                <h2 className="text-sm tracking-[0.16em] text-stone-500 uppercase">
                                    {group.name}
                                </h2>
                                <ul className="mt-3 space-y-2">
                                    {group.skills.map((skill) => (
                                        <li key={skill.id}>{skill.name}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
