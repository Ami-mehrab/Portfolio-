import { Link, usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { portfolio } = usePage().props;

    return (
        <div
            className="flex min-h-svh items-center justify-center bg-[#f7f7f6] px-4 py-6 text-neutral-800 dark:bg-[#151716] dark:text-neutral-100"
            style={{ ['--portfolio-accent' as string]: portfolio.accent }}
        >
                <Card className="w-full max-w-sm gap-4 rounded-xl border-neutral-200 bg-white py-5 shadow-none dark:border-white/10 dark:bg-[#1c1e1c]">
                <CardHeader className="px-5 text-center">
                    <Link
                        href={home()}
                        className="mb-1 flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--portfolio-accent)]"
                    >
                        {portfolio.logoUrl ? (
                            <img
                                src={portfolio.logoUrl}
                                alt=""
                                className="size-7 rounded-md object-cover"
                            />
                        ) : (
                            <AppLogoIcon className="size-7 fill-current" />
                        )}
                        <span className="text-xs font-medium tracking-[0.16em] uppercase">
                            {portfolio.siteName}
                        </span>
                    </Link>
                    <CardTitle className="text-2xl font-medium tracking-tight">
                        {title}
                    </CardTitle>
                    {description && (
                        <CardDescription className="text-stone-600 dark:text-stone-300">
                            {description}
                        </CardDescription>
                    )}
                </CardHeader>
                <CardContent className="px-5">{children}</CardContent>
            </Card>
        </div>
    );
}
