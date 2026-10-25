import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/EducationController';
import { TextareaField, TextField } from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/education';

type EducationRecord = {
    id: number;
    school: string;
    credential: string;
    summary: string | null;
    start_year: number;
    end_year: number | null;
    sort_order: number;
} | null;

export default function EducationForm({ record }: { record: EducationRecord }) {
    return (
        <AdminForm
            title={record ? 'Edit education' : 'Add education'}
            description="A school, a credential, and the years."
            backHref={index.url()}
            form={record ? update.form(record.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="School"
                        name="school"
                        defaultValue={record?.school}
                        error={errors.school}
                        required
                    />
                    <TextField
                        label="Credential"
                        name="credential"
                        defaultValue={record?.credential}
                        error={errors.credential}
                        required
                    />
                    <TextField
                        label="Start year"
                        name="start_year"
                        type="number"
                        defaultValue={record?.start_year}
                        error={errors.start_year}
                        required
                    />
                    <TextField
                        label="End year"
                        name="end_year"
                        type="number"
                        defaultValue={record?.end_year}
                        error={errors.end_year}
                    />
                    <TextareaField
                        label="Summary"
                        name="summary"
                        defaultValue={record?.summary}
                        error={errors.summary}
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={record?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
