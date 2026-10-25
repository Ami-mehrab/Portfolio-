import { Link } from '@inertiajs/react';
import { PageIntro } from '@/components/portfolio/blocks';
import type { PostCard } from '@/types/portfolio';

export default function WritingIndex({ posts }: { posts: PostCard[] }) {
    return (
        <div className="portfolio-rise mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
            <PageIntro
                index="Writing"
                title="Notes"
                text="Published essays and updates."
            />
            {posts.length === 0 ? (
                <p className="text-stone-500">No published writing yet.</p>
            ) : (
                <ul className="divide-y divide-black/10 dark:divide-white/10">
                    {posts.map((post) => (
                        <li key={post.id} className="py-8">
                            <Link href={post.href} className="block">
                                {post.publishedAt && (
                                    <time className="text-xs tracking-[0.16em] text-stone-500 uppercase">
                                        {post.publishedAt}
                                    </time>
                                )}
                                <h2 className="mt-2 text-xl font-medium tracking-tight">
                                    {post.title}
                                </h2>
                                {post.excerpt && (
                                    <p className="mt-3 leading-7 text-stone-600 dark:text-stone-300">
                                        {post.excerpt}
                                    </p>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
