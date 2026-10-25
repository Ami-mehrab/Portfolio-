import { update } from '@/actions/App/Http/Controllers/Admin/PortfolioProfileController';
import {
    BooleanField,
    ImageField,
    TextareaField,
    TextField,
} from '@/components/admin/fields';
import { AdminForm } from '@/components/admin/resource';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';

type PortfolioProfile = {
    full_name: string;
    role_title: string;
    location: string | null;
    email: string | null;
    phone: string | null;
    hero_eyebrow: string | null;
    hero_headline: string;
    hero_summary: string | null;
    about: string | null;
    portrait_url: string | null;
    resume_url: string | null;
};

export default function PortfolioProfile({
    profile,
}: {
    profile: PortfolioProfile;
}) {
    return (
        <AdminForm
            title="Profile"
            description="The introduction, biography, portrait, and résumé on the public site."
            backHref={dashboard.url()}
            form={update.form()}
        >
            {(errors) => (
                <>
                    <TextField
                        label="Full name"
                        name="full_name"
                        defaultValue={profile.full_name}
                        error={errors.full_name}
                        required
                    />
                    <TextField
                        label="Role"
                        name="role_title"
                        defaultValue={profile.role_title}
                        error={errors.role_title}
                        required
                    />
                    <TextField
                        label="Location"
                        name="location"
                        defaultValue={profile.location}
                        error={errors.location}
                    />
                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        defaultValue={profile.email}
                        error={errors.email}
                    />
                    <TextField
                        label="Phone"
                        name="phone"
                        defaultValue={profile.phone}
                        error={errors.phone}
                    />
                    <TextField
                        label="Hero eyebrow"
                        name="hero_eyebrow"
                        defaultValue={profile.hero_eyebrow}
                        error={errors.hero_eyebrow}
                        hint="Short line above the headline."
                    />
                    <TextField
                        label="Headline"
                        name="hero_headline"
                        defaultValue={profile.hero_headline}
                        error={errors.hero_headline}
                        required
                    />
                    <TextareaField
                        label="Summary"
                        name="hero_summary"
                        defaultValue={profile.hero_summary}
                        error={errors.hero_summary}
                        rows={3}
                    />
                    <TextareaField
                        label="Biography"
                        name="about"
                        defaultValue={profile.about}
                        error={errors.about}
                        rows={10}
                        hint="Separate paragraphs with a blank line."
                    />
                    <ImageField
                        label="Portrait"
                        name="portrait"
                        url={profile.portrait_url}
                        removeName="remove_portrait"
                        error={errors.portrait}
                    />
                    <div className="grid gap-2">
                        <Label htmlFor="resume">Résumé (PDF)</Label>
                        {profile.resume_url && (
                            <a
                                href={profile.resume_url}
                                className="text-sm underline"
                            >
                                Current résumé
                            </a>
                        )}
                        <Input
                            id="resume"
                            name="resume"
                            type="file"
                            accept="application/pdf"
                        />
                        {profile.resume_url && (
                            <BooleanField
                                name="remove_resume"
                                label="Remove current résumé"
                            />
                        )}
                        <InputError message={errors.resume} />
                    </div>
                </>
            )}
        </AdminForm>
    );
}
