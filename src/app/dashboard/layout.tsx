import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Sidebar from '@/components/dashboard/Sidebar';

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/auth/signin');
    }

    return (
        <div className="min-h-screen bg-cream-50">
            <Sidebar />
            <main className="ml-72 min-h-screen">
                {children}
            </main>
        </div>
    );
}
