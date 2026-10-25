import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function TextField({
    label,
    name,
    error,
    defaultValue = '',
    type = 'text',
    required = false,
    hint,
}: {
    label: string;
    name: string;
    error?: string;
    defaultValue?: string | number | null;
    type?: string;
    required?: boolean;
    hint?: string;
}) {
    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Input
                id={name}
                name={name}
                type={type}
                defaultValue={defaultValue ?? ''}
                required={required}
            />
            {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
            <InputError message={error} />
        </div>
    );
}

export function TextareaField({
    label,
    name,
    error,
    defaultValue = '',
    required = false,
    hint,
    rows = 6,
}: {
    label: string;
    name: string;
    error?: string;
    defaultValue?: string | null;
    required?: boolean;
    hint?: string;
    rows?: number;
}) {
    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Textarea
                id={name}
                name={name}
                defaultValue={defaultValue ?? ''}
                required={required}
                rows={rows}
            />
            {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
            <InputError message={error} />
        </div>
    );
}

export function BooleanField({
    name,
    label,
    defaultChecked = false,
}: {
    name: string;
    label: string;
    defaultChecked?: boolean;
}) {
    return (
        <label className="flex items-center gap-3 text-sm">
            <input type="hidden" name={name} value="0" />
            <input
                type="checkbox"
                name={name}
                value="1"
                defaultChecked={defaultChecked}
                className="size-4 rounded border-input"
            />
            {label}
        </label>
    );
}

export function ImageField({
    name,
    label,
    error,
    url,
    removeName,
}: {
    name: string;
    label: string;
    error?: string;
    url?: string | null;
    removeName?: string;
}) {
    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            {url && (
                <img
                    src={url}
                    alt=""
                    className="h-24 w-24 rounded-md object-cover"
                />
            )}
            <Input
                id={name}
                name={name}
                type="file"
                accept="image/png,image/jpeg,image/webp"
            />
            <p className="text-sm text-muted-foreground">
                JPG, PNG, or WebP. Up to 4 MB.
            </p>
            {url && removeName && (
                <BooleanField name={removeName} label="Remove current image" />
            )}
            <InputError message={error} />
        </div>
    );
}
