<?php

namespace App\Models;

use Database\Factories\SiteSettingFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $site_name
 * @property string|null $tagline
 * @property string|null $logo_path
 * @property string|null $favicon_path
 * @property string $accent_color
 * @property string|null $meta_title
 * @property string|null $meta_description
 * @property string|null $og_image_path
 * @property string|null $footer_note
 * @property string|null $contact_email
 * @property string|null $availability_label
 */
#[Fillable([
    'site_name',
    'tagline',
    'logo_path',
    'favicon_path',
    'accent_color',
    'meta_title',
    'meta_description',
    'og_image_path',
    'footer_note',
    'contact_email',
    'availability_label',
])]
class SiteSetting extends Model
{
    /** @use HasFactory<SiteSettingFactory> */
    use HasFactory;

    public static function current(): self
    {
        $setting = static::query()->first();

        if ($setting instanceof self) {
            return $setting;
        }

        return static::query()->create([
            'site_name' => (string) config('app.name', 'Portfolio'),
            'accent_color' => '#1b6b4a',
            'availability_label' => 'Available for new work',
            'footer_note' => 'Replace this sample content from the admin panel.',
        ]);
    }
}
