<?php

namespace Database\Factories;

use App\Models\SiteSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SiteSetting>
 */
class SiteSettingFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'site_name' => 'Avery Lang',
            'tagline' => 'Product design and interface engineering',
            'accent_color' => '#1b6b4a',
            'meta_title' => 'Avery Lang',
            'meta_description' => 'Sample portfolio for a product designer and engineer.',
            'footer_note' => 'Sample content. Replace it from the admin panel.',
            'contact_email' => 'hello@example.com',
            'availability_label' => 'Available for new work',
        ];
    }
}
