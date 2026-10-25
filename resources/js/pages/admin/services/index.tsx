import { destroy } from '@/actions/App/Http/Controllers/Admin/ServiceController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/services';

export default function ServicesIndex({
    services,
}: {
    services: {
        id: number;
        title: string;
        summary: string;
        sort_order: number;
        is_visible: boolean;
    }[];
}) {
    return (
        <AdminIndex
            title="Services"
            description="The ways you help, shown on the home page when visible."
            createHref={create.url()}
            empty="No services yet."
            rows={services.map((service) => ({
                id: service.id,
                title: service.title,
                meta: service.is_visible ? 'Visible' : 'Hidden',
                editHref: edit.url(service.id),
                destroyForm: destroy.form(service.id),
            }))}
        />
    );
}
