<?php

namespace App\Models;

use App\Models\Concerns\Publishes;
use App\Models\Concerns\SortsByOrder;
use App\Support\PublicImage;
use Database\Factories\TestimonialFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string|null $role
 * @property string|null $company
 * @property string $quote
 * @property string|null $avatar_path
 * @property bool $is_published
 * @property int $sort_order
 */
#[Fillable([
    'name',
    'role',
    'company',
    'quote',
    'avatar_path',
    'is_published',
    'sort_order',
])]
class Testimonial extends Model
{
    /** @use HasFactory<TestimonialFactory> */
    use HasFactory, Publishes, SortsByOrder;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::deleting(function (Testimonial $testimonial): void {
            PublicImage::delete($testimonial->avatar_path);
        });
    }
}
