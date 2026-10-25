<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveEducationRequest;
use App\Models\Education;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class EducationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/education/index', [
            'records' => Education::query()->ordered()->get(['id', 'school', 'credential', 'sort_order']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/education/form', [
            'record' => null,
        ]);
    }

    public function store(SaveEducationRequest $request): RedirectResponse
    {
        Education::query()->create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Education saved.')]);

        return to_route('admin.education.index');
    }

    public function edit(Education $education): Response
    {
        return Inertia::render('admin/education/form', [
            'record' => $education->only(['id', 'school', 'credential', 'summary', 'start_year', 'end_year', 'sort_order']),
        ]);
    }

    public function update(SaveEducationRequest $request, Education $education): RedirectResponse
    {
        $education->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Education saved.')]);

        return to_route('admin.education.index');
    }

    public function destroy(Education $education): RedirectResponse
    {
        $education->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Education removed.')]);

        return to_route('admin.education.index');
    }
}
