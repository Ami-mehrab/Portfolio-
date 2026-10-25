import { destroy } from '@/actions/App/Http/Controllers/Admin/SkillController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/skills';

export default function SkillsIndex({
    skills,
}: {
    skills: {
        id: number;
        name: string;
        group_name: string;
        sort_order: number;
    }[];
}) {
    return (
        <AdminIndex
            title="Skills"
            description="Grouped labels such as Design, Engineering, or Practice."
            createHref={create.url()}
            empty="No skills yet."
            rows={skills.map((skill) => ({
                id: skill.id,
                title: skill.name,
                meta: skill.group_name,
                editHref: edit.url(skill.id),
                destroyForm: destroy.form(skill.id),
            }))}
        />
    );
}
