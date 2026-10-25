<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => 'Product design',
            'summary' => 'From the first sketch to a shipped interface.',
            'sort_order' => 0,
            'is_visible' => true,
        ];
    }
}
