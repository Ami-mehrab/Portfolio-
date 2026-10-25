<?php

namespace App\Http\Requests\Admin;

class SavePostRequest extends AdminFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'excerpt' => ['nullable', 'string', 'max:300'],
            'body' => ['required', 'string', 'max:50000'],
            'is_published' => ['required', 'boolean'],
            'cover' => $this->imageRules(),
            'remove_cover' => ['sometimes', 'boolean'],
        ];
    }
}
