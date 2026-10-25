<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveProjectRequest;
use App\Models\Project;
use App\Support\PublicImage;
use App\Support\UniqueSlug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/projects/index', [
            'projects' => Project::query()->ordered()->get()->map(fn (Project $project): array => [
                'id' => $project->id,
                'title' => $project->title,
                'is_published' => $project->is_published,
                'is_featured' => $project->is_featured,
                'sort_order' => $project->sort_order,
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/projects/form', [
            'project' => null,
        ]);
    }

    public function store(SaveProjectRequest $request): RedirectResponse
    {
        $data = $this->payload($request);
        $cover = $request->file('cover');
        $data['cover_path'] = PublicImage::replace(
            $cover instanceof UploadedFile ? $cover : null,
            'projects',
            null,
            false,
            'cover',
        );

        Project::query()->create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Project saved.')]);

        return to_route('admin.projects.index');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('admin/projects/form', [
            'project' => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'summary' => $project->summary,
                'body' => $project->body,
                'project_url' => $project->project_url,
                'source_url' => $project->source_url,
                'client' => $project->client,
                'year' => $project->year,
                'technologies' => implode(', ', $project->technologies),
                'is_featured' => $project->is_featured,
                'is_published' => $project->is_published,
                'sort_order' => $project->sort_order,
                'cover_url' => PublicImage::url($project->cover_path),
            ],
        ]);
    }

    public function update(SaveProjectRequest $request, Project $project): RedirectResponse
    {
        $data = $this->payload($request, $project->id);
        $cover = $request->file('cover');
        $data['cover_path'] = PublicImage::replace(
            $cover instanceof UploadedFile ? $cover : null,
            'projects',
            $project->cover_path,
            $request->boolean('remove_cover'),
            'cover',
        );

        $project->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Project saved.')]);

        return to_route('admin.projects.index');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Project removed.')]);

        return to_route('admin.projects.index');
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(SaveProjectRequest $request, ?int $ignoreId = null): array
    {
        $data = $request->safe()->except(['cover', 'remove_cover', 'technologies']);
        $data['slug'] = UniqueSlug::from(
            $request->string('title')->toString(),
            Project::class,
            $ignoreId,
        );
        $data['technologies'] = collect(explode(',', $request->string('technologies')->toString()))
            ->map(fn (string $item): string => trim($item))
            ->filter(fn (string $item): bool => $item !== '')
            ->values()
            ->all();

        return $data;
    }
}
