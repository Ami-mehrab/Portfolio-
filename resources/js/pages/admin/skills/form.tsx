import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/SkillController';
import { TextField } from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/skills';

type SkillRecord = {
    id: number;
    name: string;
    group_name: string;
    sort_order: number;
} | null;

export default function SkillForm({ skill }: { skill: SkillRecord }) {
    return (
        <AdminForm
            title={skill ? 'Edit skill' : 'Add skill'}
            description="Skills with the same group name appear together."
            backHref={index.url()}
            form={skill ? update.form(skill.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Name"
                        name="name"
                        defaultValue={skill?.name}
                        error={errors.name}
                        required
                    />
                    <TextField
                        label="Group"
                        name="group_name"
                        defaultValue={skill?.group_name ?? 'General'}
                        error={errors.group_name}
                        required
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={skill?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
