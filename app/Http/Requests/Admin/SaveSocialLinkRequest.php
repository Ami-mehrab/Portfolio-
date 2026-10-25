<?php

namespace App\Http\Requests\Admin;

class SaveSocialLinkRequest extends AdminFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'label' => ['required', 'string', 'max:40'],
            'url' => ['required', 'string', 'max:255', function (string $attribute, mixed $value, \Closure $fail): void {
                if (! is_string($value) || ! $this->isAllowedUrl($value)) {
                    $fail('Enter a full https link or a mailto address.');
                }
            }],
            'sort_order' => ['required', 'integer', 'min:0', 'max:9999'],
        ];
    }

    private function isAllowedUrl(string $value): bool
    {
        $isWeb = filter_var($value, FILTER_VALIDATE_URL) !== false
            && preg_match('/^https?:\/\//i', $value) === 1;
        $isMail = preg_match('/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i', $value) === 1;

        return $isWeb || $isMail;
    }
}
