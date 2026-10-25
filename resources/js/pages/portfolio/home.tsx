import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCardView, ServiceList } from '@/components/portfolio/blocks';
import { about, contact, services as servicesPage } from '@/routes';
import { index as work } from '@/routes/work';
import { index as writing } from '@/routes/writing';
import type {
    ExperienceItem,
    PostCard,
    ProfileContent,
    ProjectCard,
    ServiceItem,
    SkillGroup,
    TestimonialItem,
} from '@/types/portfolio';

function yearsLabel(experiences: ExperienceItem[]): string | null {
    const years = experiences
        .map((item) => {
            const match = item.start.match(/(\d{4})/);

            return match ? Number(match[1]) : null;
        })
        .filter((year): year is number => year !== null);

    if (years.length === 0) {
        return null;
    }

    const span = new Date().getFullYear() - Math.min(...years);

    return span > 0 ? `${span}+ years of experience` : null;
}

function SocialPills({
    links,
}: {
    links: { id: number; label: string; url: string }[];
}) {
    return (
        <ul className="flex flex-row flex-wrap justify-center gap-2 md:flex-col md:items-end">
            {links.map((link) => (
                <li key={link.id}>
                    <a
                        href={link.url}
                        className="inline-flex rounded-full border border-[#c5dece] bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-[#16382c]"
                        {...(link.url.startsWith('http')
                            ? { target: '_blank', rel: 'noreferrer' }
                            : {})}
                    >
                        {link.label}
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default function Home({
    profile,
    featuredProjects,
    services,
    experiences,
    skillGroups,
    testimonials,
    posts,
}: {
    profile: ProfileContent;
    featuredProjects: ProjectCard[];
    services: ServiceItem[];
    experiences: ExperienceItem[];
    skillGroups: SkillGroup[];
    testimonials: TestimonialItem[];
    posts: PostCard[];
}) {
    const { portfolio } = usePage().props;
    const nameParts = profile.fullName.trim().split(/\s+/);
    const firstName = nameParts[0] ?? profile.fullName;
    const lastName = nameParts.slice(1).join(' ');
    const initials = nameParts
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase();
    const experienceLabel = yearsLabel(experiences);

    return (
        <div className="portfolio-rise space-y-4">
            <section
                className="portfolio-panel overflow-hidden rounded-[28px] border border-[#c5dece] bg-[#e7f3ec] px-5 py-8 sm:px-10 sm:py-10 dark:border-white/10 dark:bg-[#111]"
                style={{ animationDelay: '80ms' }}
            >
                <h1 className="px-1 text-center font-serif text-[clamp(2.4rem,9vw,6.5rem)] leading-[0.95] font-bold tracking-tight wrap-break-word uppercase">
                    <span className="text-transparent [-webkit-text-stroke:2px_#111] dark:[-webkit-text-stroke:2px_#fff]">
                        {firstName}
                    </span>
                    {lastName && <span> {lastName}</span>}
                </h1>

                <div className="mt-6 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                    <div className="max-w-xs md:pb-6">
                        <h2 className="text-2xl font-semibold tracking-tight">
                            {profile.roleTitle}
                        </h2>
                        {profile.heroSummary && (
                            <p className="mt-3 text-sm leading-6 text-neutral-500">
                                {profile.heroSummary}
                            </p>
                        )}
                        <Link
                            href={contact()}
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-950"
                        >
                            Let's collaborate
                            <ArrowUpRight className="size-4" />
                        </Link>
                    </div>

                    <div className="mx-auto flex w-52 justify-center sm:w-64">
                        {profile.portraitUrl ? (
                            <img
                                src={profile.portraitUrl}
                                alt={profile.fullName}
                                className="h-72 w-full object-cover object-top sm:h-80"
                            />
                        ) : (
                            <div className="flex h-72 w-full items-center justify-center bg-neutral-100 text-5xl font-semibold text-neutral-400 sm:h-80 dark:bg-white/5">
                                {initials}
                            </div>
                        )}
                    </div>

                    <SocialPills links={portfolio.socialLinks} />
                </div>
            </section>

            {services.length > 0 && (
                <section
                    className="portfolio-panel rounded-[28px] border border-[#e4d5b8] bg-[#f6f1e6] px-5 py-10 sm:px-10 dark:border-white/10 dark:bg-[#111]"
                    style={{ animationDelay: '160ms' }}
                >
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-sm text-[#8a6a32]">Services</p>
                            <h2 className="mt-1 font-serif text-4xl tracking-tight">
                                How I can help
                            </h2>
                        </div>
                        <Link
                            href={servicesPage()}
                            className="text-sm font-medium underline underline-offset-4"
                        >
                            All services
                        </Link>
                    </div>
                    <ServiceList services={services} />
                </section>
            )}

            <section
                className="portfolio-panel rounded-[28px] border border-[#c5d4e0] bg-[#e7eef3] px-5 py-10 sm:px-10 sm:py-12 dark:border-white/10 dark:bg-[#111]"
                style={{ animationDelay: '240ms' }}
            >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <h2 className="font-serif text-3xl tracking-tight sm:text-5xl">
                        Selected work
                    </h2>
                    <Link
                        href={work()}
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm dark:border-white/15"
                    >
                        View all work
                        <ArrowUpRight className="size-4" />
                    </Link>
                </div>
                {featuredProjects.length === 0 ? (
                    <p className="relative mt-10 text-neutral-500">
                        Featured projects will appear here.
                    </p>
                ) : (
                    <div className="relative mt-10 grid gap-8 md:grid-cols-2">
                        {featuredProjects.map((project, index) => (
                            <ProjectCardView
                                key={project.id}
                                project={project}
                                priority={index === 0}
                            />
                        ))}
                    </div>
                )}
            </section>

            {experiences.length > 0 && (
                <section
                    className="portfolio-panel rounded-[28px] bg-[#16382c] px-5 py-10 text-[#f4f7f2] sm:px-10"
                    style={{ animationDelay: '320ms' }}
                >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <h2 className="font-serif text-3xl tracking-tight sm:text-5xl">
                            Experience
                        </h2>
                        {experienceLabel && (
                            <p className="text-sm text-white/70">
                                {experienceLabel}
                            </p>
                        )}
                    </div>
                    <ol className="mt-8">
                        {experiences.map((experience) => (
                            <li
                                key={experience.id}
                                className="grid gap-2 border-b border-white/15 py-5 sm:grid-cols-[1fr_auto] sm:items-start"
                            >
                                <div>
                                    <p className="font-medium">
                                        {experience.company}
                                    </p>
                                    <p className="text-sm text-white/60">
                                        {experience.role}
                                    </p>
                                </div>
                                <p className="text-sm text-white/75">
                                    {experience.start}
                                    {experience.end
                                        ? ` – ${experience.end}`
                                        : ''}
                                </p>
                            </li>
                        ))}
                    </ol>
                </section>
            )}

            {(skillGroups.length > 0 ||
                testimonials.length > 0 ||
                posts.length > 0) && (
                <section className="grid gap-4 md:grid-cols-2">
                    {skillGroups.length > 0 && (
                        <div className="portfolio-panel rounded-[28px] border border-[#ddd0ee] bg-[#f3eef8] p-6 sm:p-8 dark:border-white/10 dark:bg-[#111]">
                            <h2 className="font-serif text-3xl tracking-tight">
                                /SKILLS
                            </h2>
                            <div className="mt-6 space-y-5">
                                {skillGroups.map((group) => (
                                    <div key={group.name}>
                                        <h3 className="text-sm text-neutral-500">
                                            {group.name}
                                        </h3>
                                        <ul className="mt-2 flex flex-wrap gap-2">
                                            {group.skills.map((skill) => (
                                                <li
                                                    key={skill.id}
                                                    className="rounded-full border border-neutral-200 px-3 py-1 text-sm dark:border-white/15"
                                                >
                                                    {skill.name}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {posts.length > 0 && (
                        <div className="portfolio-panel rounded-[28px] border border-[#efd0c2] bg-[#f8ece4] p-6 sm:p-8 dark:border-white/10 dark:bg-[#111]">
                            <div className="flex items-center justify-between gap-4">
                                <h2 className="font-serif text-3xl tracking-tight">
                                    /WRITING
                                </h2>
                                <Link
                                    href={writing()}
                                    className="text-sm text-neutral-500"
                                >
                                    All writing
                                </Link>
                            </div>
                            <ul className="mt-6 divide-y divide-neutral-200 dark:divide-white/10">
                                {posts.map((post) => (
                                    <li key={post.id}>
                                        <Link
                                            href={post.href}
                                            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                                        >
                                            <span className="font-medium">
                                                {post.title}
                                            </span>
                                            {post.publishedAt && (
                                                <time className="shrink-0 text-sm text-neutral-500">
                                                    {post.publishedAt}
                                                </time>
                                            )}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {testimonials.length > 0 && (
                        <div className="portfolio-panel rounded-[28px] border border-[#c5dece] bg-[#e7f3ec] p-6 sm:p-8 md:col-span-2 dark:border-white/10 dark:bg-[#111]">
                            <h2 className="font-serif text-3xl tracking-tight">
                                /NOTES
                            </h2>
                            <div className="mt-6 grid gap-6 md:grid-cols-2">
                                {testimonials.map((testimonial) => (
                                    <figure key={testimonial.id}>
                                        <blockquote className="text-lg leading-7">
                                            “{testimonial.quote}”
                                        </blockquote>
                                        <figcaption className="mt-3 text-sm text-neutral-500">
                                            {testimonial.name}
                                            {testimonial.role
                                                ? `, ${testimonial.role}`
                                                : ''}
                                            {testimonial.company
                                                ? ` · ${testimonial.company}`
                                                : ''}
                                        </figcaption>
                                    </figure>
                                ))}
                            </div>
                        </div>
                    )}
                </section>
            )}

            <section
                className="portfolio-panel rounded-[28px] bg-[#16382c] px-5 py-16 text-center text-[#f4f7f2] sm:px-10"
                style={{ animationDelay: '400ms' }}
            >
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    {portfolio.availability || 'Available for a new project'}
                </p>
                <h2 className="mx-auto mt-8 max-w-3xl font-serif text-3xl tracking-tight sm:text-5xl">
                    Have a project in mind?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#d5e6dc]">
                    {profile.heroSummary ||
                        'Tell me what you are building and what a good result looks like.'}
                </p>
                <Link
                    href={contact()}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f4f7f2] px-5 py-2.5 text-sm font-medium text-[#16382c] transition duration-300 hover:-translate-y-0.5"
                >
                    Contact me
                    <ArrowUpRight className="size-4" />
                </Link>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <Link
                        href={about()}
                        className="inline-flex max-w-full items-center gap-2 rounded-full bg-neutral-950 py-1 pr-4 pl-1 text-sm text-white dark:bg-white dark:text-neutral-950"
                    >
                        {profile.portraitUrl ? (
                            <img
                                src={profile.portraitUrl}
                                alt=""
                                className="size-8 rounded-full object-cover"
                            />
                        ) : (
                            <span className="flex size-8 items-center justify-center rounded-full bg-white/20 text-xs">
                                {initials}
                            </span>
                        )}
                        {profile.fullName}
                    </Link>
                    {portfolio.socialLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.url}
                            className="inline-flex rounded-full border border-white/30 bg-white px-4 py-2 text-sm font-medium text-[#16382c]"
                            {...(link.url.startsWith('http')
                                ? { target: '_blank', rel: 'noreferrer' }
                                : {})}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </section>
        </div>
    );
}
