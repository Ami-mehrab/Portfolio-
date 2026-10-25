import {
    store,
    update,
} from '@/actions/App/Http/Controllers/Admin/ProjectController';
import {
    BooleanField,
    ImageField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { index } from '@/routes/admin/projects';

type ProjectRecord = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    body: string | null;
    project_url: string | null;
    source_url: string | null;
    client: string | null;
    year: number | null;
    technologies: string;
    is_featured: boolean;
    is_published: boolean;
    sort_order: number;
    cover_url: string | null;
} | null;

export default function ProjectForm({ project }: { project: ProjectRecord }) {
    return (
        <AdminForm
            title={project ? 'Edit project' : 'Add project'}
            description="A case study. The address is created from the title."
            backHref={index.url()}
            form={project ? update.form(project.id) : store.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Title"
                        name="title"
                        defaultValue={project?.title}
                        error={errors.title}
                        required
                    />
                    {project && (
                        <p className="text-sm text-muted-foreground">
                            Address: /work/{project.slug}
                        </p>
                    )}
                    <TextareaField
                        label="Summary"
                        name="summary"
                        defaultValue={project?.summary}
                        error={errors.summary}
                        required
                        rows={3}
                    />
                    <TextareaField
                        label="Story"
                        name="body"
                        defaultValue={project?.body}
                        error={errors.body}
                        rows={12}
                        hint="Separate paragraphs with a blank line."
                    />
                    <TextField
                        label="Client"
                        name="client"
                        defaultValue={project?.client}
                        error={errors.client}
                    />
                    <TextField
                        label="Year"
                        name="year"
                        type="number"
                        defaultValue={project?.year}
                        error={errors.year}
                    />
                    <TextField
                        label="Technologies"
                        name="technologies"
                        defaultValue={project?.technologies}
                        error={errors.technologies}
                        hint="Comma-separated."
                    />
                    <TextField
                        label="Project URL"
                        name="project_url"
                        defaultValue={project?.project_url}
                        error={errors.project_url}
                    />
                    <TextField
                        label="Source URL"
                        name="source_url"
                        defaultValue={project?.source_url}
                        error={errors.source_url}
                    />
                    <ImageField
                        label="Cover image"
                        name="cover"
                        url={project?.cover_url}
                        removeName="remove_cover"
                        error={errors.cover}
                    />
                    <BooleanField
                        name="is_featured"
                        label="Feature on the home page"
                        defaultChecked={project?.is_featured ?? false}
                    />
                    <BooleanField
                        name="is_published"
                        label="Published"
                        defaultChecked={project?.is_published ?? false}
                    />
                    <TextField
                        label="Sort order"
                        name="sort_order"
                        type="number"
                        defaultValue={project?.sort_order ?? 0}
                        error={errors.sort_order}
                        required
                    />
                </>
            )}
        </AdminForm>
    );
}
