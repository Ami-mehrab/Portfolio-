<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Support\PortfolioCatalog;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function index(PortfolioCatalog $catalog): Response
    {
        return Inertia::render('portfolio/about', $catalog->about());
    }
}
