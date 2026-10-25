import { destroy } from '@/actions/App/Http/Controllers/Admin/EducationController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/education';

export default function EducationIndex({
    records,
}: {
    records: {
        id: number;
        school: string;
        credential: string;
        sort_order: number;
    }[];
}) {
    return (
        <AdminIndex
            title="Education"
            description="Schools and credentials on the about page."
            createHref={create.url()}
            empty="No education yet."
            rows={records.map((record) => ({
                id: record.id,
                title: record.school,
                meta: record.credential,
                editHref: edit.url(record.id),
                destroyForm: destroy.form(record.id),
            }))}
        />
    );
}
