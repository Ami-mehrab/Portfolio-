<?php

namespace App\Support;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Post;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\Testimonial;
use Illuminate\Support\Str;

class PortfolioCatalog
{
    private ?SiteSetting $site = null;

    private ?Profile $profile = null;

    public function site(): SiteSetting
    {
        return $this->site ??= SiteSetting::current();
    }

    public function profile(): Profile
    {
        return $this->profile ??= Profile::current();
    }

    /**
     * @return array<string, mixed>
     */
    public function shared(): array
    {
        $site = $this->site();
        $profile = $this->profile();

        return [
            'siteName' => $site->site_name,
            'tagline' => $site->tagline,
            'logoUrl' => PublicImage::url($site->logo_path),
            'faviconUrl' => PublicImage::url($site->favicon_path),
            'accent' => $this->accent($site->accent_color),
            'availability' => $site->availability_label,
            'contactEmail' => $site->contact_email ?: $profile->email,
            'footerNote' => $site->footer_note,
            'fullName' => $profile->full_name,
            'roleTitle' => $profile->role_title,
            'resumeUrl' => PublicImage::url($profile->resume_path),
            'socialLinks' => SocialLink::query()->ordered()->get()
                ->map(function (SocialLink $link): ?array {
                    $url = $this->safeUrl($link->url);

                    if ($url === null) {
                        return null;
                    }

                    return [
                        'id' => $link->id,
                        'label' => $link->label,
                        'url' => $url,
                    ];
                })
                ->filter()
                ->values()
                ->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function home(): array
    {
        return [
            'profile' => $this->profileCard(),
            'featuredProjects' => Project::query()->published()->where('is_featured', true)->ordered()->get()
                ->map(fn (Project $project): array => $this->projectCard($project))
                ->all(),
            'services' => $this->services(),
            'experiences' => $this->experiences(),
            'skillGroups' => $this->skillGroups(),
            'testimonials' => $this->testimonials(),
            'posts' => Post::query()->published()->latestPublished()->limit(3)->get()
                ->map(fn (Post $post): array => $this->postCard($post))
                ->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function servicesPage(): array
    {
        return [
            'profile' => $this->profileCard(),
            'services' => $this->services(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function about(): array
    {
        return [
            'profile' => $this->profileCard(),
            'experiences' => $this->experiences(),
            'education' => Education::query()->ordered()->get()->map(fn (Education $education): array => [
                'id' => $education->id,
                'school' => $education->school,
                'credential' => $education->credential,
                'summary' => $education->summary,
                'startYear' => $education->start_year,
                'endYear' => $education->end_year,
            ])->all(),
            'skillGroups' => $this->skillGroups(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function workIndex(): array
    {
        return [
            'projects' => Project::query()->published()->ordered()->get()
                ->map(fn (Project $project): array => $this->projectCard($project))
                ->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function projectPage(Project $project): array
    {
        return [
            'project' => [
                ...$this->projectCard($project),
                'body' => $project->body,
                'projectUrl' => $this->safeUrl($project->project_url),
                'sourceUrl' => $this->safeUrl($project->source_url),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function writingIndex(): array
    {
        return [
            'posts' => Post::query()->published()->latestPublished()->get()
                ->map(fn (Post $post): array => $this->postCard($post))
                ->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function postPage(Post $post): array
    {
        return [
            'post' => [
                ...$this->postCard($post),
                'body' => $post->body,
                'coverUrl' => PublicImage::url($post->cover_path),
            ],
        ];
    }

    /**
     * @return list<string>
     */
    public function sitemapUrls(): array
    {
        $urls = [
            route('home'),
            route('about'),
            route('services'),
            route('work.index'),
            route('writing.index'),
            route('contact'),
        ];

        Project::query()->published()->ordered()->pluck('slug')->each(function (mixed $slug) use (&$urls): void {
            if (is_string($slug)) {
                $urls[] = route('work.show', $slug);
            }
        });

        Post::query()->published()->latestPublished()->pluck('slug')->each(function (mixed $slug) use (&$urls): void {
            if (is_string($slug)) {
                $urls[] = route('writing.show', $slug);
            }
        });

        return $urls;
    }

    public function publishedProject(string $slug): Project
    {
        return Project::query()->published()->where('slug', $slug)->firstOrFail();
    }

    public function publishedPost(string $slug): Post
    {
        return Post::query()->published()->where('slug', $slug)->firstOrFail();
    }

    public function accent(string $color): string
    {
        return preg_match('/^#[0-9A-Fa-f]{6}$/', $color) === 1 ? $color : '#1b6b4a';
    }

    private function safeUrl(?string $url): ?string
    {
        if ($url === null || $url === '') {
            return null;
        }

        $isWeb = filter_var($url, FILTER_VALIDATE_URL) !== false
            && preg_match('/^https?:\/\//i', $url) === 1;
        $isMail = preg_match('/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i', $url) === 1;

        return $isWeb || $isMail ? $url : null;
    }

    /**
     * @return array<string, mixed>
     */
    private function profileCard(): array
    {
        $profile = $this->profile();

        return [
            'fullName' => $profile->full_name,
            'roleTitle' => $profile->role_title,
            'location' => $profile->location,
            'email' => $profile->email,
            'phone' => $profile->phone,
            'heroEyebrow' => $profile->hero_eyebrow,
            'heroHeadline' => $profile->hero_headline,
            'heroSummary' => $profile->hero_summary,
            'about' => $profile->about,
            'portraitUrl' => PublicImage::url($profile->portrait_path),
            'resumeUrl' => PublicImage::url($profile->resume_path),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function projectCard(Project $project): array
    {
        return [
            'id' => $project->id,
            'title' => $project->title,
            'slug' => $project->slug,
            'summary' => $project->summary,
            'coverUrl' => PublicImage::url($project->cover_path),
            'client' => $project->client,
            'year' => $project->year,
            'technologies' => $project->technologies,
            'href' => route('work.show', $project->slug, absolute: false),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function postCard(Post $post): array
    {
        return [
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => $post->excerpt ?: Str::limit(trim($post->body), 160),
            'publishedAt' => $post->published_at?->toFormattedDateString(),
            'href' => route('writing.show', $post->slug, absolute: false),
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function services(): array
    {
        return array_values(Service::query()->visible()->ordered()->get()->map(fn (Service $service): array => [
            'id' => $service->id,
            'title' => $service->title,
            'summary' => $service->summary,
        ])->all());
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function experiences(): array
    {
        return array_values(Experience::query()->ordered()->get()->map(fn (Experience $experience): array => [
            'id' => $experience->id,
            'company' => $experience->company,
            'role' => $experience->role,
            'location' => $experience->location,
            'summary' => $experience->summary,
            'start' => $experience->start_date->format('M Y'),
            'end' => $experience->is_current ? 'Present' : $experience->end_date?->format('M Y'),
        ])->all());
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function skillGroups(): array
    {
        return array_values(Skill::query()->ordered()->get()
            ->groupBy('group_name')
            ->map(fn ($skills, $name): array => [
                'name' => (string) $name,
                'skills' => $skills->map(fn (Skill $skill): array => [
                    'id' => $skill->id,
                    'name' => $skill->name,
                ])->values()->all(),
            ])->values()->all());
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function testimonials(): array
    {
        return array_values(Testimonial::query()->published()->ordered()->get()->map(fn (Testimonial $testimonial): array => [
            'id' => $testimonial->id,
            'name' => $testimonial->name,
            'role' => $testimonial->role,
            'company' => $testimonial->company,
            'quote' => $testimonial->quote,
            'avatarUrl' => PublicImage::url($testimonial->avatar_path),
        ])->all());
    }
}
