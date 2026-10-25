import { Form, usePage } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PageIntro } from '@/components/portfolio/blocks';
import { store } from '@/routes/contact';

export default function Contact() {
    const { portfolio } = usePage().props;

    return (
        <div className="portfolio-rise mx-auto grid w-full max-w-5xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1fr]">
            <div>
                <PageIntro
                    index="Contact"
                    title="Start with a note."
                    text="Share a little about the work, the timing, and what a good outcome looks like."
                />
                {portfolio.contactEmail && (
                    <a
                        href={`mailto:${portfolio.contactEmail}`}
                        className="-mt-6 inline-block text-sm underline underline-offset-4"
                    >
                        {portfolio.contactEmail}
                    </a>
                )}
            </div>

            <Form
                {...store.form()}
                resetOnSuccess
                className="relative space-y-5 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-white/5"
            >
                {({ errors, processing, wasSuccessful }) => (
                    <>
                        <div
                            className="absolute -left-[9999px] h-px w-px overflow-hidden"
                            aria-hidden="true"
                        >
                            <label htmlFor="company_website">
                                Company website
                            </label>
                            <input
                                id="company_website"
                                name="company_website"
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                name="name"
                                required
                                autoComplete="name"
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                required
                                autoComplete="email"
                            />
                            <InputError message={errors.email} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input id="subject" name="subject" />
                            <InputError message={errors.subject} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                                id="message"
                                name="message"
                                required
                                rows={7}
                            />
                            <InputError message={errors.message} />
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-neutral-800 px-4 py-2.5 text-sm text-white disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-900"
                        >
                            {processing ? 'Sending…' : 'Send message'}
                        </button>
                        {wasSuccessful && (
                            <p role="status" className="text-sm">
                                Thanks, your message is on its way.
                            </p>
                        )}
                    </>
                )}
            </Form>
        </div>
    );
}
