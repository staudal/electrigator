import MapView from '@/components/map/MapView';
import AppLayout from '@/layouts/app-layout';
import { map } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Map',
        href: map().url,
    },
];

export default function Map() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Map" />
            <div className="flex h-full flex-1 flex-col overflow-hidden">
                <MapView className="h-full w-full" />
            </div>
        </AppLayout>
    );
}
