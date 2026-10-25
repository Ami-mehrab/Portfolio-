import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/ExperienceController';
import {
    BooleanField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/experiences';

type ExperienceRecord = {
    id: number;
    company: string;
    role: string;
    location: string | null;
    summary: string | null;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    sort_order: number;
} | null;

export default function ExperienceForm({
    experience,
}: {
    experience: ExperienceRecord;
}) {
    return (
        <AdminForm
            title={experience ? 'Edit experience' : 'Add experience'}
            description="A role, the dates, and a short summary."
            backHref={index.url()}
            form={experience ? update.form(experience.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Role"
                        name="role"
                        defaultValue={experience?.role}
                        error={errors.role}
                        required
                    />
                    <TextField
                        label="Company"
                        name="company"
                        defaultValue={experience?.company}
                        error={errors.company}
                        required
                    />
                    <TextField
                        label="Location"
                        name="location"
                        defaultValue={experience?.location}
                        error={errors.location}
                    />
                    <TextField
                        label="Start date"
                        name="start_date"
                        type="date"
                        defaultValue={experience?.start_date}
                        error={errors.start_date}
                        required
                    />
                    <TextField
                        label="End date"
                        name="end_date"
                        type="date"
                        defaultValue={experience?.end_date}
                        error={errors.end_date}
                    />
                    <BooleanField
                        name="is_current"
                        label="I currently work here"
                        defaultChecked={experience?.is_current ?? false}
                    />
                    <TextareaField
                        label="Summary"
                        name="summary"
                        defaultValue={experience?.summary}
                        error={errors.summary}
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={experience?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
