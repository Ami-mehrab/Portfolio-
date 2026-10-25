import { destroy } from '@/actions/App/Http/Controllers/Admin/ContactMessageController';
import { Form, Head, Link } from '@inertiajs/react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { show } from '@/routes/admin/messages';

export default function MessagesIndex({
    messages,
}: {
    messages: {
        id: number;
        name: string;
        email: string;
        subject: string | null;
        is_read: boolean;
        created_at: string | null;
    }[];
}) {
    return (
        <div className="flex flex-col gap-6 p-4 md:p-6">
            <Head title="Messages" />
            <Heading
                title="Messages"
                description="Notes sent from the contact form."
            />
            {messages.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                    No messages yet.
                </p>
            ) : (
                <ul className="overflow-hidden rounded-2xl border border-[#c5dece] bg-[#f7fbf8]">
                    {messages.map((message) => (
                        <li
                            key={message.id}
                            className="flex flex-col gap-3 border-b border-[#c5dece] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <p className="font-medium">
                                    {message.name}
                                    {!message.is_read && (
                                        <span className="ml-2 text-xs text-muted-foreground">
                                            New
                                        </span>
                                    )}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {message.subject || message.email}
                                    {message.created_at
                                        ? ` · ${message.created_at}`
                                        : ''}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={show(message.id)}>Open</Link>
                                </Button>
                                <Form {...destroy.form(message.id)}>
                                    <Button
                                        type="submit"
                                        variant="ghost"
                                        size="sm"
                                    >
                                        Delete
                                    </Button>
                                </Form>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
