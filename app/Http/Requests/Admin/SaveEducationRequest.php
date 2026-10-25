<?php

namespace App\Http\Requests\Admin;

class SaveEducationRequest extends AdminFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'school' => ['required', 'string', 'max:160'],
            'credential' => ['required', 'string', 'max:160'],
            'summary' => ['nullable', 'string', 'max:2000'],
            'start_year' => ['required', 'integer', 'min:1950', 'max:2100'],
            'end_year' => ['nullable', 'integer', 'min:1950', 'max:2100', 'gte:start_year'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
