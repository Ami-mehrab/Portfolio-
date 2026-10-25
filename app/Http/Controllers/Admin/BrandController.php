<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateBrandRequest;
use App\Models\SiteSetting;
use App\Support\PublicImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class BrandController extends Controller
{
    public function edit(): Response
    {
        $site = SiteSetting::current();

        return Inertia::render('admin/brand', [
            'brand' => [
                'site_name' => $site->site_name,
                'tagline' => $site->tagline,
                'accent_color' => $site->accent_color,
                'meta_title' => $site->meta_title,
                'meta_description' => $site->meta_description,
                'footer_note' => $site->footer_note,
                'contact_email' => $site->contact_email,
                'availability_label' => $site->availability_label,
                'logo_url' => PublicImage::url($site->logo_path),
                'favicon_url' => PublicImage::url($site->favicon_path),
                'og_image_url' => PublicImage::url($site->og_image_path),
            ],
        ]);
    }

    public function update(UpdateBrandRequest $request): RedirectResponse
    {
        $site = SiteSetting::current();
        $site->fill($request->safe()->except([
            'logo',
            'favicon',
            'og_image',
            'remove_logo',
            'remove_favicon',
            'remove_og_image',
        ]));

        $site->logo_path = PublicImage::replace($this->file($request, 'logo'), 'brand', $site->logo_path, $request->boolean('remove_logo'), 'logo');
        $site->favicon_path = PublicImage::replace($this->file($request, 'favicon'), 'brand', $site->favicon_path, $request->boolean('remove_favicon'), 'favicon');
        $site->og_image_path = PublicImage::replace($this->file($request, 'og_image'), 'brand', $site->og_image_path, $request->boolean('remove_og_image'), 'og_image');
        $site->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Branding saved.')]);

        return to_route('admin.brand.edit');
    }

    private function file(UpdateBrandRequest $request, string $key): ?UploadedFile
    {
        $file = $request->file($key);

        return $file instanceof UploadedFile ? $file : null;
    }
}
