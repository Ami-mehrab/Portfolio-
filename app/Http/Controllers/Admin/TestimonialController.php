<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveTestimonialRequest;
use App\Models\Testimonial;
use App\Support\PublicImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/testimonials/index', [
            'testimonials' => Testimonial::query()->ordered()->get(['id', 'name', 'company', 'is_published', 'sort_order']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/testimonials/form', [
            'testimonial' => null,
        ]);
    }

    public function store(SaveTestimonialRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['avatar', 'remove_avatar']);
        $avatar = $request->file('avatar');
        $data['avatar_path'] = PublicImage::replace(
            $avatar instanceof UploadedFile ? $avatar : null,
            'testimonials',
            null,
            false,
            'avatar',
        );

        Testimonial::query()->create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Testimonial saved.')]);

        return to_route('admin.testimonials.index');
    }

    public function edit(Testimonial $testimonial): Response
    {
        return Inertia::render('admin/testimonials/form', [
            'testimonial' => [
                'id' => $testimonial->id,
                'name' => $testimonial->name,
                'role' => $testimonial->role,
                'company' => $testimonial->company,
                'quote' => $testimonial->quote,
                'is_published' => $testimonial->is_published,
                'sort_order' => $testimonial->sort_order,
                'avatar_url' => PublicImage::url($testimonial->avatar_path),
            ],
        ]);
    }

    public function update(SaveTestimonialRequest $request, Testimonial $testimonial): RedirectResponse
    {
        $attributes = $request->safe()->except(['avatar', 'remove_avatar']);
        $avatar = $request->file('avatar');
        $attributes['avatar_path'] = PublicImage::replace(
            $avatar instanceof UploadedFile ? $avatar : null,
            'testimonials',
            $testimonial->avatar_path,
            $request->boolean('remove_avatar'),
            'avatar',
        );

        $testimonial->update($attributes);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Testimonial saved.')]);

        return to_route('admin.testimonials.index');
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        $testimonial->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Testimonial removed.')]);

        return to_route('admin.testimonials.index');
    }
}
