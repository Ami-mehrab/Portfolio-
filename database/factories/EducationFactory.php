<?php

namespace Database\Factories;

use App\Models\Education;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Education>
 */
class EducationFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'school' => 'State College of Art',
            'credential' => 'BFA, Graphic Design',
            'summary' => 'Studied typography, systems, and interaction.',
            'start_year' => 2014,
            'end_year' => 2018,
            'sort_order' => 0,
        ];
    }
}
