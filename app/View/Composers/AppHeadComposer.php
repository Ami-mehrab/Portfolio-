<?php

namespace App\View\Composers;

use App\Support\SeoPresenter;
use Illuminate\Contracts\View\View;

class AppHeadComposer
{
    public function __construct(private SeoPresenter $seo) {}

    public function compose(View $view): void
    {
        $view->with('seo', $this->seo->forRequest(request()));
    }
}
