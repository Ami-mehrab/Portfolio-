<?php

namespace App\Http\Requests\Admin;

class UpdatePortfolioProfileRequest extends AdminFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:120'],
            'role_title' => ['required', 'string', 'max:160'],
            'location' => ['nullable', 'string', 'max:120'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:40'],
            'hero_eyebrow' => ['nullable', 'string', 'max:80'],
            'hero_headline' => ['required', 'string', 'max:200'],
            'hero_summary' => ['nullable', 'string', 'max:400'],
            'about' => ['nullable', 'string', 'max:10000'],
            'portrait' => $this->imageRules(),
            'resume' => ['nullable', 'file', 'mimes:pdf', 'max:8192'],
            'remove_portrait' => ['sometimes', 'boolean'],
            'remove_resume' => ['sometimes', 'boolean'],
        ];
    }
}
