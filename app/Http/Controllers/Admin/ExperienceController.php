<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveExperienceRequest;
use App\Models\Experience;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/experiences/index', [
            'experiences' => Experience::query()->ordered()->get()->map(fn (Experience $experience): array => [
                'id' => $experience->id,
                'company' => $experience->company,
                'role' => $experience->role,
                'sort_order' => $experience->sort_order,
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/experiences/form', [
            'experience' => null,
        ]);
    }

    public function store(SaveExperienceRequest $request): RedirectResponse
    {
        Experience::query()->create($this->payload($request));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Experience saved.')]);

        return to_route('admin.experiences.index');
    }

    public function edit(Experience $experience): Response
    {
        return Inertia::render('admin/experiences/form', [
            'experience' => [
                'id' => $experience->id,
                'company' => $experience->company,
                'role' => $experience->role,
                'location' => $experience->location,
                'summary' => $experience->summary,
                'start_date' => $experience->start_date->toDateString(),
                'end_date' => $experience->end_date?->toDateString(),
                'is_current' => $experience->is_current,
                'sort_order' => $experience->sort_order,
            ],
        ]);
    }

    public function update(SaveExperienceRequest $request, Experience $experience): RedirectResponse
    {
        $experience->update($this->payload($request));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Experience saved.')]);

        return to_route('admin.experiences.index');
    }

    public function destroy(Experience $experience): RedirectResponse
    {
        $experience->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Experience removed.')]);

        return to_route('admin.experiences.index');
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(SaveExperienceRequest $request): array
    {
        $data = $request->validated();

        if ($request->boolean('is_current')) {
            $data['end_date'] = null;
        }

        return $data;
    }
}
