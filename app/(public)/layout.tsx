import React from "react";
import Sidebar from "../../components/Sidebar";

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="container mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <main className="lg:col-span-2 order-1 bg-white p-4 rounded-lg shadow-md">
                {children}
            </main>

            <div className="lg:col-span-1 order-2">
                {/* <Sidebar /> */}
            </div>

        </div>
    );
};

export default Layout;
