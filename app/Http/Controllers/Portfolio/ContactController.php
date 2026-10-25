<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactMessageRequest;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('portfolio/contact');
    }

    public function store(StoreContactMessageRequest $request): RedirectResponse
    {
        if ($request->filled('company_website')) {
            Inertia::flash('toast', ['type' => 'success', 'message' => __('Thanks, your message is on its way.')]);

            return to_route('contact');
        }

        ContactMessage::query()->create([
            'name' => $request->string('name')->toString(),
            'email' => $request->string('email')->toString(),
            'subject' => $request->filled('subject') ? $request->string('subject')->toString() : null,
            'body' => $request->string('message')->toString(),
            'ip' => $request->ip(),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Thanks, your message is on its way.')]);

        return to_route('contact');
    }
}
