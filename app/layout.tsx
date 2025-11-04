import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import './globals.css'


export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body cz-shortcut-listen="true">
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>

    )
}
