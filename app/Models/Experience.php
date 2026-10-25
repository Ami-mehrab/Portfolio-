<?php

namespace App\Models;

use App\Models\Concerns\SortsByOrder;
use Database\Factories\ExperienceFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $company
 * @property string $role
 * @property string|null $location
 * @property string|null $summary
 * @property Carbon $start_date
 * @property Carbon|null $end_date
 * @property bool $is_current
 * @property int $sort_order
 */
#[Fillable([
    'company',
    'role',
    'location',
    'summary',
    'start_date',
    'end_date',
    'is_current',
    'sort_order',
])]
class Experience extends Model
{
    /** @use HasFactory<ExperienceFactory> */
    use HasFactory, SortsByOrder;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'is_current' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
