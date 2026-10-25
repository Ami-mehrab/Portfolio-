<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Post;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('dashboard', [
            'stats' => [
                'projects' => Project::query()->count(),
                'publishedProjects' => Project::query()->published()->count(),
                'posts' => Post::query()->count(),
                'unreadMessages' => ContactMessage::query()->whereNull('read_at')->count(),
            ],
            'recentMessages' => ContactMessage::query()->latest()->limit(5)->get()->map(fn (ContactMessage $message): array => [
                'id' => $message->id,
                'name' => $message->name,
                'subject' => $message->subject,
                'is_read' => $message->read_at !== null,
                'created_at' => $message->created_at?->diffForHumans(),
            ]),
        ]);
    }
}
