import Sidebar from '@/src/components/public/Sidebar'

export default function SidebarLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
                <main className="flex-1 min-w-0">
                    {children}
                </main>
                <Sidebar />
            </div>
        </div>
    )
}
