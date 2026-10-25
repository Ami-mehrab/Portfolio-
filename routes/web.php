<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Portfolio\AboutController;
use App\Http\Controllers\Portfolio\ContactController;
use App\Http\Controllers\Portfolio\HomeController;
use App\Http\Controllers\Portfolio\RobotsController;
use App\Http\Controllers\Portfolio\ServiceController;
use App\Http\Controllers\Portfolio\SitemapController;
use App\Http\Controllers\Portfolio\WorkController;
use App\Http\Controllers\Portfolio\WritingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [AboutController::class, 'index'])->name('about');
Route::get('/services', [ServiceController::class, 'index'])->name('services');
Route::get('/work', [WorkController::class, 'index'])->name('work.index');
Route::get('/work/{project}', [WorkController::class, 'show'])->name('work.show');
Route::get('/writing', [WritingController::class, 'index'])->name('writing.index');
Route::get('/writing/{post}', [WritingController::class, 'show'])->name('writing.show');
Route::get('/contact', [ContactController::class, 'create'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:5,1')->name('contact.store');
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');
Route::get('/robots.txt', [RobotsController::class, 'index'])->name('robots');

Route::middleware(['auth', 'verified', 'can:manage-portfolio'])->prefix('admin')->name('admin.')->group(function () {
    require __DIR__.'/admin.php';
});

Route::middleware(['auth', 'verified', 'can:manage-portfolio'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
});

require __DIR__.'/settings.php';
