import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/PostController';
import {
    BooleanField,
    ImageField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/posts';

type PostRecord = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    body: string;
    is_published: boolean;
    cover_url: string | null;
} | null;

export default function PostForm({ post }: { post: PostRecord }) {
    return (
        <AdminForm
            title={post ? 'Edit writing' : 'Add writing'}
            description="The address is created from the title."
            backHref={index.url()}
            form={post ? update.form(post.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Title"
                        name="title"
                        defaultValue={post?.title}
                        error={errors.title}
                        required
                    />
                    {post && (
                        <p className="text-sm text-muted-foreground">
                            Address: /writing/{post.slug}
                        </p>
                    )}
                    <TextareaField
                        label="Excerpt"
                        name="excerpt"
                        defaultValue={post?.excerpt}
                        error={errors.excerpt}
                        rows={3}
                    />
                    <TextareaField
                        label="Body"
                        name="body"
                        defaultValue={post?.body}
                        error={errors.body}
                        required
                        rows={14}
                        hint="Separate paragraphs with a blank line."
                    />
                    <ImageField
                        label="Cover image"
                        name="cover"
                        url={post?.cover_url}
                        removeName="remove_cover"
                        error={errors.cover}
                    />
                    <BooleanField
                        name="is_published"
                        label="Published"
                        defaultChecked={post?.is_published ?? false}
                    />
                </>
            )}
        </AdminForm>
    );
}
