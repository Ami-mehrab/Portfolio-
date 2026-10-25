<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePortfolioProfileRequest;
use App\Models\Profile;
use App\Support\PublicImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioProfileController extends Controller
{
    public function edit(): Response
    {
        $profile = Profile::current();

        return Inertia::render('admin/profile', [
            'profile' => [
                'full_name' => $profile->full_name,
                'role_title' => $profile->role_title,
                'location' => $profile->location,
                'email' => $profile->email,
                'phone' => $profile->phone,
                'hero_eyebrow' => $profile->hero_eyebrow,
                'hero_headline' => $profile->hero_headline,
                'hero_summary' => $profile->hero_summary,
                'about' => $profile->about,
                'portrait_url' => PublicImage::url($profile->portrait_path),
                'resume_url' => PublicImage::url($profile->resume_path),
            ],
        ]);
    }

    public function update(UpdatePortfolioProfileRequest $request): RedirectResponse
    {
        $profile = Profile::current();
        $profile->fill($request->safe()->except([
            'portrait',
            'resume',
            'remove_portrait',
            'remove_resume',
        ]));

        $portrait = $request->file('portrait');
        $resume = $request->file('resume');

        $profile->portrait_path = PublicImage::replace(
            $portrait instanceof UploadedFile ? $portrait : null,
            'portraits',
            $profile->portrait_path,
            $request->boolean('remove_portrait'),
            'portrait',
        );
        $profile->resume_path = PublicImage::replace(
            $resume instanceof UploadedFile ? $resume : null,
            'resumes',
            $profile->resume_path,
            $request->boolean('remove_resume'),
            'resume',
        );
        $profile->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Profile saved.')]);

        return to_route('admin.profile.edit');
    }
}
