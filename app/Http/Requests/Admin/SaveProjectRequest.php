<?php

namespace App\Http\Requests\Admin;

class SaveProjectRequest extends AdminFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'summary' => ['required', 'string', 'max:400'],
            'body' => ['nullable', 'string', 'max:50000'],
            'project_url' => ['nullable', 'url', 'max:255'],
            'source_url' => ['nullable', 'url', 'max:255'],
            'client' => ['nullable', 'string', 'max:120'],
            'year' => ['nullable', 'integer', 'min:1900', 'max:2100'],
            'technologies' => ['nullable', 'string', 'max:500'],
            'is_featured' => ['required', 'boolean'],
            'is_published' => ['required', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:9999'],
            'cover' => $this->imageRules(),
            'remove_cover' => ['sometimes', 'boolean'],
        ];
    }
}
