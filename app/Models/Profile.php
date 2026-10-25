<?php

namespace App\Models;

use Database\Factories\ProfileFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $full_name
 * @property string $role_title
 * @property string|null $location
 * @property string|null $email
 * @property string|null $phone
 * @property string|null $hero_eyebrow
 * @property string $hero_headline
 * @property string|null $hero_summary
 * @property string|null $about
 * @property string|null $portrait_path
 * @property string|null $resume_path
 */
#[Fillable([
    'full_name',
    'role_title',
    'location',
    'email',
    'phone',
    'hero_eyebrow',
    'hero_headline',
    'hero_summary',
    'about',
    'portrait_path',
    'resume_path',
])]
class Profile extends Model
{
    /** @use HasFactory<ProfileFactory> */
    use HasFactory;

    public static function current(): self
    {
        $profile = static::query()->first();

        if ($profile instanceof self) {
            return $profile;
        }

        return static::query()->create([
            'full_name' => (string) config('app.name', 'Portfolio'),
            'role_title' => 'Designer and engineer',
            'hero_headline' => 'A portfolio ready for your work.',
            'hero_summary' => 'Add your story, projects, and contact details from the admin panel.',
            'about' => 'This text is a placeholder. Replace it with your own biography.',
        ]);
    }
}
