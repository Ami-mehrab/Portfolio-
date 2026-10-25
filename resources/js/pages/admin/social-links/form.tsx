import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/SocialLinkController';
import { TextField } from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/social-links';

type LinkRecord = {
    id: number;
    label: string;
    url: string;
    sort_order: number;
} | null;

export default function SocialLinkForm({ link }: { link: LinkRecord }) {
    return (
        <AdminForm
            title={link ? 'Edit link' : 'Add link'}
            description="A label and a destination."
            backHref={index.url()}
            form={link ? update.form(link.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Label"
                        name="label"
                        defaultValue={link?.label}
                        error={errors.label}
                        required
                    />
                    <TextField
                        label="URL"
                        name="url"
                        defaultValue={link?.url}
                        error={errors.url}
                        required
                        hint="https://example.com or mailto:you@example.com"
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={link?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
