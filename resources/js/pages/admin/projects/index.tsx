import { destroy } from '@/actions/App/Http/Controllers/Admin/ProjectController';
import { AdminIndex } from '@/components/admin/resource';
import { create, edit } from '@/routes/admin/projects';

export default function ProjectsIndex({
    projects,
}: {
    projects: {
        id: number;
        title: string;
        is_published: boolean;
        is_featured: boolean;
        sort_order: number;
    }[];
}) {
    return (
        <AdminIndex
            title="Projects"
            description="Drafts stay private until you publish them. Featured projects appear on the home page."
            createHref={create.url()}
            empty="No projects yet."
            rows={projects.map((project) => ({
                id: project.id,
                title: project.title,
                meta: [
                    project.is_published ? 'Published' : 'Draft',
                    project.is_featured ? 'Featured' : null,
                ]
                    .filter(Boolean)
                    .join(' · '),
                editHref: edit.url(project.id),
                destroyForm: destroy.form(project.id),
            }))}
        />
    );
}
