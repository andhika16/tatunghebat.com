import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import './globals.css'
import { Poppins } from 'next/font/google';

const poppins = Poppins({
    weight: '300',
    subsets: ['latin'],
    style: 'normal'
})

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" >

            <body cz-shortcut-listen="true" >
                <Navbar />
                <main className={poppins.className} > {children}</main>
                <Footer />
            </body >
        </html >

    )
}
