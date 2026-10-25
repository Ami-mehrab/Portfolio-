import { Form, Head, Link } from '@inertiajs/react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import type { RouteFormDefinition } from '@/wayfinder';
import type { ReactNode } from 'react';

export function AdminIndex({
    title,
    description,
    createHref,
    rows,
    empty,
}: {
    title: string;
    description: string;
    createHref?: string;
    rows: {
        id: number;
        title: string;
        meta?: string;
        editHref: string;
        destroyForm: RouteFormDefinition<'post'>;
    }[];
    empty: string;
}) {
    return (
        <div className="flex flex-col gap-6 p-4 md:p-6">
            <Head title={title} />
            <div className="flex flex-wrap items-end justify-between gap-4">
                <Heading title={title} description={description} />
                {createHref && (
                    <Button
                        asChild
                        className="rounded-full bg-[#16382c] text-[#f4f7f2] hover:bg-[#1b6b4a]"
                    >
                        <Link href={createHref}>Add</Link>
                    </Button>
                )}
            </div>

            {rows.length === 0 ? (
                <p className="text-sm text-muted-foreground">{empty}</p>
            ) : (
                <ul className="overflow-hidden rounded-2xl border border-[#c5dece] bg-[#f7fbf8]">
                    {rows.map((row) => (
                        <li
                            key={row.id}
                            className="flex flex-col gap-3 border-b border-[#c5dece] px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <p className="font-medium">{row.title}</p>
                                {row.meta && (
                                    <p className="text-sm text-muted-foreground">
                                        {row.meta}
                                    </p>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={row.editHref}>Edit</Link>
                                </Button>
                                <Form {...row.destroyForm}>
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

export function AdminForm({
    title,
    description,
    backHref,
    form,
    children,
}: {
    title: string;
    description: string;
    backHref: string;
    form: RouteFormDefinition<'post'>;
    children: (errors: Record<string, string>) => ReactNode;
}) {
    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">
            <Head title={title} />
            <div>
                <Button variant="ghost" asChild className="mb-4 px-0">
                    <Link href={backHref}>Back</Link>
                </Button>
                <Heading title={title} description={description} />
            </div>
            <Form
                {...form}
                options={{ preserveScroll: true }}
                className="space-y-6 rounded-2xl border border-[#c5dece] bg-[#f7fbf8] p-5 sm:p-6"
            >
                {({ errors, processing }) => (
                    <>
                        {children(errors)}
                        <Button
                            type="submit"
                            disabled={processing}
                            className="rounded-full bg-[#16382c] text-[#f4f7f2] hover:bg-[#1b6b4a]"
                        >
                            {processing ? 'Saving…' : 'Save'}
                        </Button>
                    </>
                )}
            </Form>
        </div>
    );
}
