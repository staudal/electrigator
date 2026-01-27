import AppLayout from '@/layouts/app-layout';
import { map, vehicles } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Map',
        href: map().url,
    },
    {
        title: 'Vehicles',
        href: vehicles().url,
    },
];

export default function Vehicles() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Vehicles" />
            <div className="flex h-full flex-1 flex-col overflow-hidden p-6">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold tracking-tight">
                        Vehicles
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Manage your vehicle fleet
                    </p>
                </div>
                <div className="flex-1 rounded-lg border border-dashed p-8">
                    <p className="text-center text-muted-foreground">
                        Vehicle management content goes here
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}
