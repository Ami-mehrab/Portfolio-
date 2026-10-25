<?php

namespace App\Models;

use App\Models\Concerns\SortsByOrder;
use Database\Factories\ServiceFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $title
 * @property string $summary
 * @property int $sort_order
 * @property bool $is_visible
 */
#[Fillable(['title', 'summary', 'sort_order', 'is_visible'])]
class Service extends Model
{
    /** @use HasFactory<ServiceFactory> */
    use HasFactory, SortsByOrder;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
            'is_visible' => 'boolean',
        ];
    }

    /**
     * @param  Builder<static>  $query
     * @return Builder<static>
     */
    #[Scope]
    protected function visible(Builder $query): Builder
    {
        return $query->where('is_visible', true);
    }
}
