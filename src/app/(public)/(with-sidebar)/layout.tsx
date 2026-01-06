import Sidebar from '@/src/components/public/Sidebar'

export default function SidebarLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex-1 max-w-screen-xl mx-auto w-full px-2 sm:px-3 lg:px-4 py-4">
            <div className="flex flex-col lg:flex-row gap-4">
                <main className="flex-1 min-w-0">
                    {children}
                </main>
                <Sidebar />
            </div>
        </div>
    )
}

