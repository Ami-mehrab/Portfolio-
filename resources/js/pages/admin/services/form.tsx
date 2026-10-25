import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/ServiceController';
import {
    BooleanField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/services';

type ServiceRecord = {
    id: number;
    title: string;
    summary: string;
    sort_order: number;
    is_visible: boolean;
} | null;

export default function ServiceForm({ service }: { service: ServiceRecord }) {
    return (
        <AdminForm
            title={service ? 'Edit service' : 'Add service'}
            description="A short offer visitors can scan."
            backHref={index.url()}
            form={service ? update.form(service.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Title"
                        name="title"
                        defaultValue={service?.title}
                        error={errors.title}
                        required
                    />
                    <TextareaField
                        label="Summary"
                        name="summary"
                        defaultValue={service?.summary}
                        error={errors.summary}
                        required
                    />
                    <BooleanField
                        name="is_visible"
                        label="Show on the site"
                        defaultChecked={service?.is_visible ?? true}
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={service?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
