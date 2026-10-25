<?php

namespace App\Models;

use App\Models\Concerns\Publishes;
use App\Models\Concerns\SortsByOrder;
use App\Support\PublicImage;
use Database\Factories\ProjectFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string $summary
 * @property string|null $body
 * @property string|null $cover_path
 * @property string|null $project_url
 * @property string|null $source_url
 * @property string|null $client
 * @property int|null $year
 * @property list<string> $technologies
 * @property bool $is_featured
 * @property bool $is_published
 * @property int $sort_order
 */
#[Fillable([
    'title',
    'slug',
    'summary',
    'body',
    'cover_path',
    'project_url',
    'source_url',
    'client',
    'year',
    'technologies',
    'is_featured',
    'is_published',
    'sort_order',
])]
class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory, Publishes, SortsByOrder;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'technologies' => 'array',
            'year' => 'integer',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::deleting(function (Project $project): void {
            PublicImage::delete($project->cover_path);
        });
    }
}
