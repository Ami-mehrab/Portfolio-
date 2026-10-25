<?php

use App\Models\ContactMessage;
use App\Models\Post;
use App\Models\Project;
use App\Models\Service;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Fortify\Features;

test('the home page renders published work', function () {
    Project::factory()->create([
        'title' => 'Visible Work',
        'is_featured' => true,
        'is_published' => true,
    ]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/home')
            ->where('featuredProjects.0.title', 'Visible Work'));
});

test('the services page lists visible services only', function () {
    Service::factory()->create([
        'title' => 'Product design',
        'sort_order' => 1,
        'is_visible' => true,
    ]);
    Service::factory()->create([
        'title' => 'Hidden retainer',
        'sort_order' => 2,
        'is_visible' => false,
    ]);

    $this->get(route('services'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/services')
            ->has('services', 1)
            ->where('services.0.title', 'Product design'));
});

test('unpublished projects and posts stay off the public site', function () {
    $project = Project::factory()->unpublished()->create(['slug' => 'secret-project']);
    $post = Post::factory()->unpublished()->create(['slug' => 'secret-note']);

    $this->get(route('work.show', $project->slug))->assertNotFound();
    $this->get(route('writing.show', $post->slug))->assertNotFound();
    $this->get(route('work.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->has('projects', 0));
});

test('the contact form stores a message and rejects an empty one', function () {
    $this->post(route('contact.store'), [])
        ->assertSessionHasErrors(['name', 'email', 'message']);

    $this->post(route('contact.store'), [
        'name' => 'Ada Visitor',
        'email' => 'ada@example.com',
        'subject' => 'Hello',
        'message' => 'I would like to talk about a new product.',
    ])->assertRedirect(route('contact'));

    $this->assertDatabaseHas('contact_messages', [
        'email' => 'ada@example.com',
        'subject' => 'Hello',
    ]);
});

test('the contact honeypot does not store a message', function () {
    $this->post(route('contact.store'), [
        'name' => 'Bot',
        'email' => 'bot@example.com',
        'message' => 'This is an automated message.',
        'company_website' => 'https://spam.example',
    ])->assertRedirect(route('contact'));

    expect(ContactMessage::query()->count())->toBe(0);
});

test('the sitemap lists published work only', function () {
    Project::factory()->create(['slug' => 'public-project', 'is_published' => true]);
    Project::factory()->unpublished()->create(['slug' => 'hidden-project']);

    $this->get(route('sitemap'))
        ->assertOk()
        ->assertSee(route('work.show', 'public-project'), false)
        ->assertDontSee('hidden-project', false);
});

test('robots.txt points at the sitemap', function () {
    $this->get(route('robots'))
        ->assertOk()
        ->assertSee(route('sitemap'), false);
});

test('public registration stays closed unless it is enabled', function () {
    if (Features::enabled(Features::registration())) {
        $this->markTestSkipped('Registration is enabled for this environment.');
    }

    $this->get('/register')->assertNotFound();
});

test('guests cannot open the admin', function () {
    $this->get(route('admin.projects.index'))->assertRedirect(route('login'));
});
