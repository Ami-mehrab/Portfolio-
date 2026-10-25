import { Link } from '@inertiajs/react';
import { Prose } from '@/components/portfolio/blocks';
import { index as writing } from '@/routes/writing';
import type { PostPage } from '@/types/portfolio';

export default function WritingShow({ post }: { post: PostPage }) {
    return (
        <article className="portfolio-rise mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
            <Link
                href={writing()}
                className="text-sm text-stone-500 underline-offset-4 hover:underline"
            >
                All writing
            </Link>
            {post.publishedAt && (
                <time className="mt-8 block text-xs tracking-[0.16em] text-stone-500 uppercase">
                    {post.publishedAt}
                </time>
            )}
            <h1 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
                {post.title}
            </h1>
            {post.excerpt && (
                <p className="mt-6 text-lg leading-relaxed text-stone-600 dark:text-stone-300">
                    {post.excerpt}
                </p>
            )}
            {post.coverUrl && (
                <img
                    src={post.coverUrl}
                    alt=""
                    className="mt-10 aspect-[16/9] w-full rounded-2xl object-cover"
                />
            )}
            <div className="mt-10">
                <Prose text={post.body} />
            </div>
        </article>
    );
}
