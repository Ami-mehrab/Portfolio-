<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveSocialLinkRequest;
use App\Models\SocialLink;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SocialLinkController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/social-links/index', [
            'links' => SocialLink::query()->ordered()->get(['id', 'label', 'url', 'sort_order']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/social-links/form', [
            'link' => null,
        ]);
    }

    public function store(SaveSocialLinkRequest $request): RedirectResponse
    {
        SocialLink::query()->create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Social link saved.')]);

        return to_route('admin.social-links.index');
    }

    public function edit(SocialLink $socialLink): Response
    {
        return Inertia::render('admin/social-links/form', [
            'link' => $socialLink->only(['id', 'label', 'url', 'sort_order']),
        ]);
    }

    public function update(SaveSocialLinkRequest $request, SocialLink $socialLink): RedirectResponse
    {
        $socialLink->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Social link saved.')]);

        return to_route('admin.social-links.index');
    }

    public function destroy(SocialLink $socialLink): RedirectResponse
    {
        $socialLink->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Social link removed.')]);

        return to_route('admin.social-links.index');
    }
}
