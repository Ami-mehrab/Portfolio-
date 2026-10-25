<?php

namespace App\Support;

use App\Models\Post;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\SocialLink;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SeoPresenter
{
    public function __construct(private PortfolioCatalog $catalog) {}

    /**
     * @return array{title: string, description: string, canonical: string, image: string|null, favicon: string|null, accent: string, jsonLd: string}
     */
    public function forRequest(Request $request): array
    {
        $site = $this->catalog->site();
        $profile = $this->catalog->profile();
        $title = $site->meta_title ?: $profile->full_name;
        $description = $site->meta_description ?: ($profile->hero_summary ?: $site->tagline);
        $image = PublicImage::url($site->og_image_path) ?: PublicImage::url($profile->portrait_path);

        $route = $request->route()?->getName();

        if ($route === 'work.show') {
            $slug = $request->route('project');
            $project = is_string($slug)
                ? Project::query()->published()->where('slug', $slug)->first()
                : null;

            if ($project instanceof Project) {
                $title = $project->title;
                $description = $project->summary;
                $image = PublicImage::url($project->cover_path) ?: $image;
            }
        }

        if ($route === 'writing.show') {
            $slug = $request->route('post');
            $post = is_string($slug)
                ? Post::query()->published()->where('slug', $slug)->first()
                : null;

            if ($post instanceof Post) {
                $title = $post->title;
                $description = $post->excerpt ?: Str::limit(trim($post->body), 160);
                $image = PublicImage::url($post->cover_path) ?: $image;
            }
        }

        if ($route === 'about') {
            $title = 'About';
            $description = Str::limit(trim((string) $profile->about), 160) ?: $description;
        }

        if ($route === 'work.index') {
            $title = 'Work';
        }

        if ($route === 'writing.index') {
            $title = 'Writing';
        }

        if ($route === 'contact') {
            $title = 'Contact';
            $description = 'Start a project with '.$profile->full_name.'.';
        }

        $documentTitle = $title === $site->site_name
            ? $site->site_name
            : $title.' — '.$site->site_name;

        return [
            'title' => $documentTitle,
            'description' => Str::limit(trim(strip_tags((string) $description)), 160),
            'canonical' => $request->url(),
            'image' => $image,
            'favicon' => PublicImage::url($site->favicon_path),
            'accent' => $this->catalog->accent($site->accent_color),
            'jsonLd' => $this->jsonLd($site, $profile, $request),
        ];
    }

    private function jsonLd(SiteSetting $site, Profile $profile, Request $request): string
    {
        $sameAs = SocialLink::query()->ordered()->pluck('url')->filter(fn (mixed $url): bool => is_string($url))->values()->all();

        $payload = [
            '@context' => 'https://schema.org',
            '@type' => 'Person',
            'name' => $profile->full_name,
            'jobTitle' => $profile->role_title,
            'url' => route('home'),
            'email' => $profile->email,
            'telephone' => $profile->phone,
            'address' => $profile->location,
            'description' => $profile->hero_summary,
            'image' => PublicImage::url($profile->portrait_path),
            'sameAs' => $sameAs,
            'worksFor' => [
                '@type' => 'Organization',
                'name' => $site->site_name,
                'url' => $request->getSchemeAndHttpHost(),
            ],
        ];

        $encoded = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);

        return is_string($encoded) ? $encoded : '{}';
    }
}
