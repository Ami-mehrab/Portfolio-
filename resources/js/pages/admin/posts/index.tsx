import { destroy } from '@/actions/App/Http/Controllers/Admin/PostController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/posts';

export default function PostsIndex({
    posts,
}: {
    posts: {
        id: number;
        title: string;
        is_published: boolean;
        published_at: string | null;
    }[];
}) {
    return (
        <AdminIndex
            title="Writing"
            description="Essays and notes. Drafts stay off the public site."
            createHref={create.url()}
            empty="No writing yet."
            rows={posts.map((post) => ({
                id: post.id,
                title: post.title,
                meta: post.is_published
                    ? `Published ${post.published_at ?? ''}`.trim()
                    : 'Draft',
                editHref: edit.url(post.id),
                destroyForm: destroy.form(post.id),
            }))}
        />
    );
}
