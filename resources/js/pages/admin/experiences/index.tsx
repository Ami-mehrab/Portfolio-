import { destroy } from '@/actions/App/Http/Controllers/Admin/ExperienceController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/experiences';

export default function ExperiencesIndex({
    experiences,
}: {
    experiences: {
        id: number;
        company: string;
        role: string;
        sort_order: number;
    }[];
}) {
    return (
        <AdminIndex
            title="Experience"
            description="Roles shown on the home page and about page."
            createHref={create.url()}
            empty="No experience yet."
            rows={experiences.map((experience) => ({
                id: experience.id,
                title: `${experience.role}, ${experience.company}`,
                meta: `Order ${experience.sort_order}`,
                editHref: edit.url(experience.id),
                destroyForm: destroy.form(experience.id),
            }))}
        />
    );
}
