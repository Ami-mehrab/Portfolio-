<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveSkillRequest;
use App\Models\Skill;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SkillController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/skills/index', [
            'skills' => Skill::query()->ordered()->get(['id', 'name', 'group_name', 'sort_order']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/skills/form', [
            'skill' => null,
        ]);
    }

    public function store(SaveSkillRequest $request): RedirectResponse
    {
        Skill::query()->create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Skill saved.')]);

        return to_route('admin.skills.index');
    }

    public function edit(Skill $skill): Response
    {
        return Inertia::render('admin/skills/form', [
            'skill' => $skill->only(['id', 'name', 'group_name', 'sort_order']),
        ]);
    }

    public function update(SaveSkillRequest $request, Skill $skill): RedirectResponse
    {
        $skill->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Skill saved.')]);

        return to_route('admin.skills.index');
    }

    public function destroy(Skill $skill): RedirectResponse
    {
        $skill->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Skill removed.')]);

        return to_route('admin.skills.index');
    }
}
