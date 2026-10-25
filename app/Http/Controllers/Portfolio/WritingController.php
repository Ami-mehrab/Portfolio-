<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Support\PortfolioCatalog;
use Inertia\Inertia;
use Inertia\Response;

class WritingController extends Controller
{
    public function index(PortfolioCatalog $catalog): Response
    {
        return Inertia::render('portfolio/writing/index', $catalog->writingIndex());
    }

    public function show(PortfolioCatalog $catalog, string $post): Response
    {
        return Inertia::render('portfolio/writing/show', $catalog->postPage(
            $catalog->publishedPost($post),
        ));
    }
}
