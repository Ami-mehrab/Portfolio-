<?php

namespace Database\Factories;

use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Profile>
 */
class ProfileFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'full_name' => 'Avery Lang',
            'role_title' => 'Product designer and frontend engineer',
            'location' => 'Lisbon, Portugal',
            'email' => 'hello@example.com',
            'phone' => '+1 555 010 2040',
            'hero_eyebrow' => 'Independent studio',
            'hero_headline' => 'Interfaces with a point of view.',
            'hero_summary' => 'I design and build calm digital products for teams who care how the work feels.',
            'about' => 'This is sample biography text. Replace it with your own story from the admin panel.',
        ];
    }
}
