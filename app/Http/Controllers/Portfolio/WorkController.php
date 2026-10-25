<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Support\PortfolioCatalog;
use Inertia\Inertia;
use Inertia\Response;

class WorkController extends Controller
{
    public function index(PortfolioCatalog $catalog): Response
    {
        return Inertia::render('portfolio/work/index', $catalog->workIndex());
    }

    public function show(PortfolioCatalog $catalog, string $project): Response
    {
        return Inertia::render('portfolio/work/show', $catalog->projectPage(
            $catalog->publishedProject($project),
        ));
    }
}
