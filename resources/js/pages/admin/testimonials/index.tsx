import { destroy } from '@/actions/App/Http/Controllers/Admin/TestimonialController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/testimonials';

export default function TestimonialsIndex({
    testimonials,
}: {
    testimonials: {
        id: number;
        name: string;
        company: string | null;
        is_published: boolean;
        sort_order: number;
    }[];
}) {
    return (
        <AdminIndex
            title="Testimonials"
            description="Short quotes from people you have worked with."
            createHref={create.url()}
            empty="No testimonials yet."
            rows={testimonials.map((testimonial) => ({
                id: testimonial.id,
                title: testimonial.name,
                meta: [
                    testimonial.company,
                    testimonial.is_published ? 'Published' : 'Hidden',
                ]
                    .filter(Boolean)
                    .join(' · '),
                editHref: edit.url(testimonial.id),
                destroyForm: destroy.form(testimonial.id),
            }))}
        />
    );
}
