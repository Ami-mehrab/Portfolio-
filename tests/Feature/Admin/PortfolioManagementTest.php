<?php

use App\Models\Project;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('an owner can update branding', function () {
    $this->actingAs(User::factory()->create())
        ->put(route('admin.brand.update'), [
            'site_name' => 'Studio North',
            'accent_color' => '#0f766e',
            'tagline' => 'A quieter studio',
        ])
        ->assertRedirect(route('admin.brand.edit'));

    expect(SiteSetting::query()->first()?->site_name)->toBe('Studio North')
        ->and(SiteSetting::query()->first()?->accent_color)->toBe('#0f766e');
});

test('branding rejects an unsafe accent color', function () {
    $this->actingAs(User::factory()->create())
        ->from(route('admin.brand.edit'))
        ->put(route('admin.brand.update'), [
            'site_name' => 'Studio North',
            'accent_color' => 'red',
        ])
        ->assertSessionHasErrors('accent_color');
});

test('an owner can publish a project and keep a draft private', function () {
    Storage::fake('public');

    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('admin.projects.store'), [
            'title' => 'Atlas',
            'summary' => 'A planning board for dispatch teams.',
            'body' => 'The morning starts here.',
            'technologies' => 'Laravel, React',
            'is_featured' => '1',
            'is_published' => '1',
            'sort_order' => '1',
            'cover' => UploadedFile::fake()->image('cover.jpg'),
        ])
        ->assertRedirect(route('admin.projects.index'));

    $project = Project::query()->where('title', 'Atlas')->first();

    expect($project)->not->toBeNull()
        ->and($project->slug)->toBe('atlas')
        ->and($project->technologies)->toBe(['Laravel', 'React'])
        ->and($project->cover_path)->not->toBeNull();

    Storage::disk('public')->assertExists((string) $project->cover_path);

    $this->actingAs($user)
        ->post(route('admin.projects.store'), [
            'title' => 'Atlas',
            'summary' => 'A second version of the same idea.',
            'is_featured' => '0',
            'is_published' => '0',
            'sort_order' => '2',
        ])
        ->assertRedirect(route('admin.projects.index'));

    expect(Project::query()->where('slug', 'atlas-2')->where('is_published', false)->exists())->toBeTrue();

    $this->get(route('work.show', 'atlas'))->assertOk();
    $this->get(route('work.show', 'atlas-2'))->assertNotFound();
});

test('a typed project slug is ignored and the title decides the address', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.projects.store'), [
            'title' => 'Northline Atlas',
            'slug' => 'typed-by-hand',
            'summary' => 'A planning board for dispatch teams.',
            'is_featured' => '0',
            'is_published' => '1',
            'sort_order' => '1',
        ])
        ->assertRedirect(route('admin.projects.index'));

    expect(Project::query()->where('title', 'Northline Atlas')->first()?->slug)->toBe('northline-atlas');
});

test('a project rejects a file that is not an image', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.projects.store'), [
            'title' => 'Atlas',
            'summary' => 'A planning board for dispatch teams.',
            'is_featured' => '1',
            'is_published' => '1',
            'sort_order' => '1',
            'cover' => UploadedFile::fake()->create('notes.pdf', 100, 'application/pdf'),
        ])
        ->assertSessionHasErrors('cover');
});

test('an owner can remove a project', function () {
    $project = Project::factory()->create();

    $this->actingAs(User::factory()->create())
        ->delete(route('admin.projects.destroy', $project))
        ->assertRedirect(route('admin.projects.index'));

    $this->assertModelMissing($project);
});

test('social links reject scriptable urls', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.social-links.store'), [
            'label' => 'Bad',
            'url' => 'javascript:alert(1)',
            'sort_order' => 1,
        ])
        ->assertSessionHasErrors('url');
});

test('unverified users cannot manage the portfolio', function () {
    $this->actingAs(User::factory()->unverified()->create())
        ->get(route('admin.projects.index'))
        ->assertRedirect(route('verification.notice'));
});
