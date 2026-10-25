<?php

namespace App\Models;

use App\Models\Concerns\SortsByOrder;
use Database\Factories\EducationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $school
 * @property string $credential
 * @property string|null $summary
 * @property int $start_year
 * @property int|null $end_year
 * @property int $sort_order
 */
#[Fillable([
    'school',
    'credential',
    'summary',
    'start_year',
    'end_year',
    'sort_order',
])]
class Education extends Model
{
    /** @use HasFactory<EducationFactory> */
    use HasFactory, SortsByOrder;

    protected $table = 'education';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_year' => 'integer',
            'end_year' => 'integer',
            'sort_order' => 'integer',
        ];
    }
}
