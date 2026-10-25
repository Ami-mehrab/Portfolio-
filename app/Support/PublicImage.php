<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class PublicImage
{
    public static function replace(?UploadedFile $file, string $directory, ?string $current, bool $remove, string $field): ?string
    {
        if ($file instanceof UploadedFile) {
            $stored = $file->store($directory, 'public');

            if (! is_string($stored)) {
                throw ValidationException::withMessages([
                    $field => __('The file could not be saved.'),
                ]);
            }

            self::delete($current);

            return $stored;
        }

        if ($remove) {
            self::delete($current);

            return null;
        }

        return $current;
    }

    public static function delete(?string $path): void
    {
        if (! self::isSafePath($path)) {
            return;
        }

        Storage::disk('public')->delete($path);
    }

    public static function url(?string $path): ?string
    {
        if (! self::isSafePath($path)) {
            return null;
        }

        return Storage::disk('public')->url($path);
    }

    private static function isSafePath(?string $path): bool
    {
        return is_string($path)
            && $path !== ''
            && ! str_contains($path, '..')
            && ! str_starts_with($path, '/');
    }
}
