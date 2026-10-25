import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { dashboard, home } from '@/routes';
import { edit as editBrand } from '@/routes/admin/brand';
import {
    index as messages,
    show as showMessage,
} from '@/routes/admin/messages';
import { index as posts } from '@/routes/admin/posts';
import { edit as editProfile } from '@/routes/admin/profile';
import { index as projects } from '@/routes/admin/projects';

export default function Dashboard({
    stats,
    recentMessages,
}: {
    stats: {
        projects: number;
        publishedProjects: number;
        posts: number;
        unreadMessages: number;
    };
    recentMessages: {
        id: number;
        name: string;
        subject: string | null;
        is_read: boolean;
        created_at: string | null;
    }[];
}) {
    const cards = [
        {
            label: 'Projects',
            value: `${stats.publishedProjects} published`,
            detail: `${stats.projects} total`,
            href: projects.url(),
        },
        {
            label: 'Writing',
            value: String(stats.posts),
            detail: 'Notes and drafts',
            href: posts.url(),
        },
        {
            label: 'Inbox',
            value: String(stats.unreadMessages),
            detail: 'Unread messages',
            href: messages.url(),
        },
    ];

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl tracking-tight">Portfolio</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Edit the public site without changing code. Change
                            the owner password in settings before sharing this
                            install.
                        </p>
                    </div>
                    <Button
                        asChild
                        className="rounded-full bg-[#16382c] text-[#f4f7f2] hover:bg-[#1b6b4a]"
                    >
                        <Link href={home()}>View site</Link>
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {cards.map((card, index) => (
                        <Link
                            key={card.label}
                            href={card.href}
                            className={`rounded-2xl border p-5 transition duration-300 hover:-translate-y-0.5 ${
                                [
                                    'border-[#b7d4c4] bg-[#e5f2ea]',
                                    'border-[#e4d5b8] bg-[#f6f1e6]',
                                    'border-[#c5d4e0] bg-[#e7eef3]',
                                ][index]
                            }`}
                        >
                            <p className="text-sm text-muted-foreground">
                                {card.label}
                            </p>
                            <p className="mt-2 text-3xl font-semibold tracking-tight">
                                {card.value}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {card.detail}
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <section className="rounded-2xl border border-[#c5dece] bg-[#f7fbf8] p-5">
                        <h2 className="text-2xl">Start here</h2>
                        <div className="mt-4 flex flex-wrap gap-2">
                            <Button variant="outline" asChild>
                                <Link href={editProfile()}>Profile</Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href={editBrand()}>Branding</Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href={projects()}>Projects</Link>
                            </Button>
                        </div>
                    </section>
                    <section className="rounded-2xl border border-[#c5dece] bg-[#f7fbf8] p-5">
                        <h2 className="text-2xl">Recent messages</h2>
                        {recentMessages.length === 0 ? (
                            <p className="mt-4 text-sm text-muted-foreground">
                                New contact form messages will show up here.
                            </p>
                        ) : (
                            <ul className="mt-4 divide-y">
                                {recentMessages.map((message) => (
                                    <li key={message.id}>
                                        <Link
                                            href={showMessage(message.id)}
                                            className="flex items-center justify-between gap-3 py-3 text-sm"
                                        >
                                            <span>
                                                <span className="font-medium">
                                                    {message.name}
                                                </span>
                                                {message.subject
                                                    ? ` — ${message.subject}`
                                                    : ''}
                                                {!message.is_read && (
                                                    <span className="ml-2 text-xs text-muted-foreground">
                                                        New
                                                    </span>
                                                )}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {message.created_at}
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
