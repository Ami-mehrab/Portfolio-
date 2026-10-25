<?php

namespace App\Http\Middleware;

use App\Models\ContactMessage;
use App\Support\PortfolioCatalog;
use App\Support\SeoPresenter;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    public function __construct(
        private PortfolioCatalog $catalog,
        private SeoPresenter $seo,
    ) {}

    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => $this->catalog->site()->site_name,
            'auth' => [
                'user' => $request->user(),
            ],
            'portfolio' => $this->catalog->shared(),
            'seo' => $this->seo->forRequest($request),
            'admin' => [
                'unreadMessages' => $request->user()
                    ? ContactMessage::query()->whereNull('read_at')->count()
                    : 0,
            ],
            'canRegister' => (bool) config('portfolio.allow_registration'),
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
