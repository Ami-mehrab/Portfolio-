import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import { about, contact, home, services } from '@/routes';
import { index as work } from '@/routes/work';
import { index as writing } from '@/routes/writing';

const navigation = [
    { label: 'Home', href: home(), path: home.url() },
    { label: 'Work', href: work(), path: work.url() },
    { label: 'Service', href: services(), path: services.url() },
    { label: 'About', href: about(), path: about.url() },
    { label: 'Writing', href: writing(), path: writing.url() },
    { label: 'Contact', href: contact(), path: contact.url() },
];

export default function PortfolioLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const page = usePage();
    const { portfolio, seo } = page.props;
    const { url } = page;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [open, setOpen] = useState(false);
    const nextTheme = resolvedAppearance === 'dark' ? 'light' : 'dark';
    const current = url.split('?')[0] ?? '/';
    const isHome = page.component === 'portfolio/home';

    return (
        <div
            className="min-h-screen bg-[#b7cfc2] bg-[radial-gradient(circle_at_top,#d7ebe0,#8fb39f)] text-[#16382c] dark:bg-[#10241c] dark:text-[#e7eee9]"
            style={{ ['--portfolio-accent' as string]: portfolio.accent }}
        >
            <Head title={seo.title}>
                <meta name="description" content={seo.description} />
                <link rel="canonical" href={seo.canonical} />
                <meta property="og:title" content={seo.title} />
                <meta property="og:description" content={seo.description} />
                <meta property="og:url" content={seo.canonical} />
                <meta property="og:type" content="website" />
                {seo.image && <meta property="og:image" content={seo.image} />}
                {seo.favicon && <link rel="icon" href={seo.favicon} />}
            </Head>

            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
            >
                Skip to content
            </a>

            <div className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-5 sm:py-6">
                <header className="portfolio-panel rounded-[28px] bg-[#16382c] px-4 py-4 text-[#f4f7f2] sm:px-8">
                    <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
                        <p className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            {portfolio.availability || 'Available for a new project'}
                        </p>

                        <nav
                            aria-label="Primary"
                            className="hidden items-center gap-6 text-sm md:flex"
                        >
                            {navigation.map((item) => {
                                const active =
                                    current === item.path ||
                                    current.startsWith(`${item.path}/`);

                                return (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        prefetch
                                        aria-current={active ? 'page' : undefined}
                                        className={
                                            active
                                                ? 'font-medium text-white'
                                                : 'text-white/70 hover:text-white'
                                        }
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="inline-flex size-9 items-center justify-center text-white/80"
                                aria-label={
                                    nextTheme === 'dark'
                                        ? 'Switch to dark theme'
                                        : 'Switch to light theme'
                                }
                                onClick={() => updateAppearance(nextTheme)}
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="size-4" />
                                ) : (
                                    <Moon className="size-4" />
                                )}
                            </button>
                            <Link
                                href={contact()}
                                className="inline-flex items-center gap-2 rounded-full bg-[#f4f7f2] px-4 py-2 text-sm font-medium text-[#16382c]"
                            >
                                Let's Talk
                                <ArrowUpRight className="size-4" />
                            </Link>
                            <button
                                type="button"
                                className="inline-flex size-9 items-center justify-center md:hidden"
                                aria-expanded={open}
                                aria-controls="mobile-navigation"
                                onClick={() => setOpen((value) => !value)}
                            >
                                {open ? (
                                    <X className="size-4" />
                                ) : (
                                    <Menu className="size-4" />
                                )}
                                <span className="sr-only">Menu</span>
                            </button>
                        </div>
                    </div>

                    {open && (
                        <nav
                            id="mobile-navigation"
                            aria-label="Mobile"
                            className="mt-4 border-t border-white/15 pt-4 md:hidden"
                        >
                            <ul className="grid gap-2">
                                {navigation.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="block py-1"
                                            onClick={() => setOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </header>

                <main id="content" className="mt-4">
                    {isHome ? (
                        children
                    ) : (
                        <div className="rounded-[28px] border border-[#c5dece] bg-[#f3f7f4] dark:border-white/10 dark:bg-[#111]">
                            {children}
                        </div>
                    )}
                </main>

                <footer className="mt-6 rounded-[28px] bg-[#16382c] px-5 py-8 text-center text-sm leading-6 text-[#d7e7de]">
                    <Link
                        href={home()}
                        className="font-serif text-2xl text-[#f4f7f2]"
                    >
                        {portfolio.siteName}
                    </Link>
                    {portfolio.footerNote && (
                        <p className="mx-auto mt-3 max-w-md text-sm leading-6">
                            {portfolio.footerNote}
                        </p>
                    )}
                </footer>
            </div>
        </div>
    );
}
