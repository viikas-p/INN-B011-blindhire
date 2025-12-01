import { Sidebar } from '@/components/dashboard/Sidebar';
import { Header } from '@/components/dashboard/Header';
import { RightPanel } from '@/components/dashboard/RightPanel';

export default function CompanyDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] text-slate-200 selection:bg-cyan-500/30">
            <Sidebar />
            <RightPanel />

            <div className="lg:pl-64 xl:pr-80 relative z-10">
                <Header />
                <main className="p-6 lg:p-8 max-w-7xl mx-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
