<?php

namespace Database\Factories;

use App\Models\Experience;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Experience>
 */
class ExperienceFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'company' => 'Northline',
            'role' => 'Product designer',
            'location' => 'Remote',
            'summary' => 'Shaped the product from brief to interface.',
            'start_date' => '2022-03-01',
            'end_date' => null,
            'is_current' => true,
            'sort_order' => 0,
        ];
    }
}
