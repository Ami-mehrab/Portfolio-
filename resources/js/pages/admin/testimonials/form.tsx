import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/TestimonialController';
import {
    BooleanField,
    ImageField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/testimonials';

type TestimonialRecord = {
    id: number;
    name: string;
    role: string | null;
    company: string | null;
    quote: string;
    is_published: boolean;
    sort_order: number;
    avatar_url: string | null;
} | null;

export default function TestimonialForm({
    testimonial,
}: {
    testimonial: TestimonialRecord;
}) {
    return (
        <AdminForm
            title={testimonial ? 'Edit testimonial' : 'Add testimonial'}
            description="A quote, a name, and an optional portrait."
            backHref={index.url()}
            form={testimonial ? update.form(testimonial.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Name"
                        name="name"
                        defaultValue={testimonial?.name}
                        error={errors.name}
                        required
                    />
                    <TextField
                        label="Role"
                        name="role"
                        defaultValue={testimonial?.role}
                        error={errors.role}
                    />
                    <TextField
                        label="Company"
                        name="company"
                        defaultValue={testimonial?.company}
                        error={errors.company}
                    />
                    <TextareaField
                        label="Quote"
                        name="quote"
                        defaultValue={testimonial?.quote}
                        error={errors.quote}
                        required
                    />
                    <ImageField
                        label="Portrait"
                        name="avatar"
                        url={testimonial?.avatar_url}
                        removeName="remove_avatar"
                        error={errors.avatar}
                    />
                    <BooleanField
                        name="is_published"
                        label="Published"
                        defaultChecked={testimonial?.is_published ?? true}
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={testimonial?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
