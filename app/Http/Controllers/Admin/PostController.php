<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SavePostRequest;
use App\Models\Post;
use App\Support\PublicImage;
use App\Support\UniqueSlug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/posts/index', [
            'posts' => Post::query()->latest('id')->get()->map(fn (Post $post): array => [
                'id' => $post->id,
                'title' => $post->title,
                'is_published' => $post->is_published,
                'published_at' => $post->published_at?->toFormattedDateString(),
            ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/posts/form', [
            'post' => null,
        ]);
    }

    public function store(SavePostRequest $request): RedirectResponse
    {
        $data = $this->payload($request);
        $cover = $request->file('cover');
        $data['cover_path'] = PublicImage::replace(
            $cover instanceof UploadedFile ? $cover : null,
            'posts',
            null,
            false,
            'cover',
        );

        Post::query()->create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Writing saved.')]);

        return to_route('admin.posts.index');
    }

    public function edit(Post $post): Response
    {
        return Inertia::render('admin/posts/form', [
            'post' => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt,
                'body' => $post->body,
                'is_published' => $post->is_published,
                'cover_url' => PublicImage::url($post->cover_path),
            ],
        ]);
    }

    public function update(SavePostRequest $request, Post $post): RedirectResponse
    {
        $data = $this->payload($request, $post);
        $cover = $request->file('cover');
        $data['cover_path'] = PublicImage::replace(
            $cover instanceof UploadedFile ? $cover : null,
            'posts',
            $post->cover_path,
            $request->boolean('remove_cover'),
            'cover',
        );

        $post->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Writing saved.')]);

        return to_route('admin.posts.index');
    }

    public function destroy(Post $post): RedirectResponse
    {
        $post->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Writing removed.')]);

        return to_route('admin.posts.index');
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(SavePostRequest $request, ?Post $post = null): array
    {
        $data = $request->safe()->except(['cover', 'remove_cover']);
        $ignoreId = $post instanceof Post ? $post->id : null;
        $data['slug'] = UniqueSlug::from(
            $request->string('title')->toString(),
            Post::class,
            $ignoreId,
        );
        $publishedAt = $post instanceof Post && $post->published_at !== null
            ? $post->published_at
            : now();
        $data['published_at'] = $request->boolean('is_published') ? $publishedAt : null;

        return $data;
    }
}
