import { destroy } from '@/actions/App/Http/Controllers/Admin/SocialLinkController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/social-links';

export default function SocialLinksIndex({
    links,
}: {
    links: { id: number; label: string; url: string; sort_order: number }[];
}) {
    return (
        <AdminIndex
            title="Social links"
            description="Links shown in the footer. Use a full https address or a mailto link."
            createHref={create.url()}
            empty="No links yet."
            rows={links.map((link) => ({
                id: link.id,
                title: link.label,
                meta: link.url,
                editHref: edit.url(link.id),
                destroyForm: destroy.form(link.id),
            }))}
        />
    );
}
