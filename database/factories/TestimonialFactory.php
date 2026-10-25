<?php

namespace Database\Factories;

use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Testimonial>
 */
class TestimonialFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => 'Sample Client',
            'role' => 'Founder',
            'company' => 'Example Studio',
            'quote' => 'A clear partner from the first conversation through launch.',
            'is_published' => true,
            'sort_order' => 0,
        ];
    }
}
