import { update } from '@/actions/App/Http/Controllers/Admin/BrandController';
import {
    ImageField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import { dashboard } from '@/routes';

type Brand = {
    site_name: string;
    tagline: string | null;
    accent_color: string;
    meta_title: string | null;
    meta_description: string | null;
    footer_note: string | null;
    contact_email: string | null;
    availability_label: string | null;
    logo_url: string | null;
    favicon_url: string | null;
    og_image_url: string | null;
};

export default function Brand({ brand }: { brand: Brand }) {
    return (
        <AdminForm
            title="Branding"
            description="The name, color, and images visitors see across the site."
            backHref={dashboard.url()}
            form={update.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Site name"
                        name="site_name"
                        defaultValue={brand.site_name}
                        error={errors.site_name}
                        required
                    />
                    <TextField
                        label="Tagline"
                        name="tagline"
                        defaultValue={brand.tagline}
                        error={errors.tagline}
                    />
                    <TextField
                        label="Accent color"
                        name="accent_color"
                        type="color"
                        defaultValue={brand.accent_color}
                        error={errors.accent_color}
                        required
                        hint="Used for links, buttons, and highlights."
                    />
                    <TextField
                        label="Availability"
                        name="availability_label"
                        defaultValue={brand.availability_label}
                        error={errors.availability_label}
                        hint='Example: "Available for new work". Leave blank to hide it.'
                    />
                    <TextField
                        label="Public contact email"
                        name="contact_email"
                        type="email"
                        defaultValue={brand.contact_email}
                        error={errors.contact_email}
                    />
                    <TextareaField
                        label="Footer note"
                        name="footer_note"
                        defaultValue={brand.footer_note}
                        error={errors.footer_note}
                        rows={3}
                    />
                    <TextField
                        label="SEO title"
                        name="meta_title"
                        defaultValue={brand.meta_title}
                        error={errors.meta_title}
                        hint="About 70 characters. Falls back to your name."
                    />
                    <TextareaField
                        label="SEO description"
                        name="meta_description"
                        defaultValue={brand.meta_description}
                        error={errors.meta_description}
                        rows={3}
                        hint="About 160 characters."
                    />
                    <ImageField
                        label="Logo"
                        name="logo"
                        url={brand.logo_url}
                        removeName="remove_logo"
                        error={errors.logo}
                    />
                    <ImageField
                        label="Favicon"
                        name="favicon"
                        url={brand.favicon_url}
                        removeName="remove_favicon"
                        error={errors.favicon}
                    />
                    <ImageField
                        label="Social share image"
                        name="og_image"
                        url={brand.og_image_url}
                        removeName="remove_og_image"
                        error={errors.og_image}
                    />
                </>
            )}
        </AdminForm>
    );
}
