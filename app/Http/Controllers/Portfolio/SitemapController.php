<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Support\PortfolioCatalog;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function index(PortfolioCatalog $catalog): Response
    {
        return response()
            ->view('sitemap', ['urls' => $catalog->sitemapUrls()])
            ->header('Content-Type', 'application/xml');
    }
}
