import { Link, usePage } from '@inertiajs/react';
import { PageIntro, ServiceList } from '@/components/portfolio/blocks';
import { contact } from '@/routes';
import type { ProfileContent, ServiceItem } from '@/types/portfolio';

export default function Services({
    profile,
    services,
}: {
    profile: ProfileContent;
    services: ServiceItem[];
}) {
    const { portfolio } = usePage().props;

    return (
        <div className="portfolio-rise mx-auto w-full max-w-5xl px-5 py-16 sm:px-8">
            <PageIntro
                index="Services"
                title="How the work happens"
                text={
                    profile.heroSummary ??
                    `${profile.fullName} helps teams shape a product and ship the interface.`
                }
            />
            <ServiceList services={services} />
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-8 dark:border-white/10">
                <p className="text-base">
                    {portfolio.availability || 'Open for a conversation.'}
                </p>
                <Link
                    href={contact()}
                    className="text-sm underline decoration-[var(--portfolio-accent)] underline-offset-4"
                >
                    Start a project
                </Link>
            </div>
        </div>
    );
}
