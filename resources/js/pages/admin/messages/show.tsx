import { destroy } from '@/actions/App/Http/Controllers/Admin/ContactMessageController';
import { Form, Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { index } from '@/routes/admin/messages';

export default function MessageShow({
    message,
}: {
    message: {
        id: number;
        name: string;
        email: string;
        subject: string | null;
        body: string;
        created_at: string | null;
    };
}) {
    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">
            <Head title={message.subject || message.name} />
            <Button variant="ghost" asChild className="w-fit px-0">
                <Link href={index()}>Back</Link>
            </Button>
            <article className="rounded-2xl border border-[#c5dece] bg-[#f7fbf8] p-5">
                <h1 className="font-serif text-3xl tracking-tight">
                    {message.subject || 'Message'}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    {message.name} ·{' '}
                    <a className="underline" href={`mailto:${message.email}`}>
                        {message.email}
                    </a>
                    {message.created_at ? ` · ${message.created_at}` : ''}
                </p>
                <p className="mt-6 leading-7 whitespace-pre-wrap">
                    {message.body}
                </p>
            </article>
            <Form {...destroy.form(message.id)}>
                <Button type="submit" variant="destructive">
                    Delete message
                </Button>
            </Form>
        </div>
    );
}
