<?php

use App\Http\Controllers\Admin\BrandController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\EducationController;
use App\Http\Controllers\Admin\ExperienceController;
use App\Http\Controllers\Admin\PortfolioProfileController;
use App\Http\Controllers\Admin\PostController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\ServiceController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\Admin\SocialLinkController;
use App\Http\Controllers\Admin\TestimonialController;
use Illuminate\Support\Facades\Route;

Route::get('brand', [BrandController::class, 'edit'])->name('brand.edit');
Route::put('brand', [BrandController::class, 'update'])->name('brand.update');
Route::get('profile', [PortfolioProfileController::class, 'edit'])->name('profile.edit');
Route::put('profile', [PortfolioProfileController::class, 'update'])->name('profile.update');

Route::resource('social-links', SocialLinkController::class)->except(['show']);
Route::resource('experiences', ExperienceController::class)->except(['show']);
Route::resource('education', EducationController::class)->except(['show']);
Route::resource('skills', SkillController::class)->except(['show']);
Route::resource('services', ServiceController::class)->except(['show']);
Route::resource('projects', ProjectController::class)->except(['show']);
Route::resource('testimonials', TestimonialController::class)->except(['show']);
Route::resource('posts', PostController::class)->except(['show']);
Route::resource('messages', ContactMessageController::class)->only(['index', 'show', 'destroy']);
