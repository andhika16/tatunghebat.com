"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";

// === Data menu dinamis ===
const NAV_LINKS = [
    { title: "BERANDA", href: "/" },
    { title: "PROFIL DESA", href: "profil-desa" },
    { title: "LEMBAGA DESA", href: "#lembaga" },
    {
        title: "INFORMASI",
        dropdown: [
            { title: "Berita Desa", href: "#berita" },
            { title: "Agenda Kegiatan", href: "#agenda" },
            { title: "Pengumuman", href: "#pengumuman" },
            { title: "Layanan Publik", href: "#layanan" },
        ],
    },
    {
        title: "POTENSI",
        dropdown: [
            { title: "POTENSI", href: "#potensi" },
            { title: "pertanian", href: "#pertanian" },
            { title: "wisata", href: "#wisata" }
        ],
    },
    { title: "REGULASI", href: "#regulasi" },
];

const poppins = Poppins({
    weight: "300",
    subsets: ["latin"],
    style: "normal",
})

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    return (
        <header className={`${poppins.className}max-w-7xl sticky top-0 z-50 tracking-wider primary text-white shadow-md`} >
            <div className="overflow-hidden sm:py-2 whitespace-nowrap bg-white py-2">
                <p className="animate-marquee text-black text-sm font-semibold">
                    🌾 Selamat Datang di Website Desa Tatung — Bersama Membangun Desa yang Maju, Aman, dan Sejahtera 🌿
                </p>
            </div>
            <div className="max-w-6xl container mx-auto sm:px-2 px-4">
                {/* Header atas */}
                <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-8 h-8 text-blue-900"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                                <path d="M3 9h18"></path>
                                <path d="M9 21V9"></path>
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">Website Resmi Desa Tatung</h1>
                            <p className="text-sm text-blue-200 ">Kec.Balong Kab.Ponorogo</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div className="hidden md:flex items-center bg-white rounded-2xl gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Pencarian..."
                                className="pl-4 pr-10 py-2 rounded-full text-gray-800 w-64"
                            />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute right-3 top-2.5 w-5 h-5 text-gray-500"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                        </div>
                    </div>

                    {/* Toggle mobile */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden focus:outline-none"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-6 h-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            {isMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <>
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Navigasi */}
                <nav className={`${isMenuOpen ? "flex" : "hidden"} justify-between md:flex pb-4`}>
                    <ul className="flex flex-col md:flex-row gap-2 md:gap-6 text-sm relative">
                        {NAV_LINKS.map((item) =>
                            item.dropdown ? (
                                <li
                                    key={item.title}
                                    className="relative group"
                                    onMouseEnter={() => setActiveDropdown(item.title)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <button
                                        onClick={() =>
                                            setActiveDropdown(
                                                activeDropdown === item.title ? null : item.title
                                            )
                                        }
                                        className=" py-2 hover:text-blue-200 flex items-center gap-1"
                                    >
                                        {item.title}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.title ? "rotate-180" : ""
                                                }`}
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </button>

                                    {/* Dropdown Items */}
                                    <ul
                                        className={`absolute bg-white text-gray-800 rounded-lg mt-2 shadow-lg min-w-[180px] z-10 transition-all duration-200 ${activeDropdown === item.title
                                            ? "opacity-100 translate-y-0 visible"
                                            : "opacity-0 -translate-y-2 invisible"
                                            }`}
                                    >
                                        {item.dropdown.map((sub) => (
                                            <li key={sub.title}>
                                                <Link
                                                    href={sub.href}
                                                    className="block px-4 py-2 hover:bg-blue-100"
                                                >
                                                    {sub.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ) : (
                                <li key={item.title}>
                                    <Link
                                        href={item.href}
                                        className="block py-2 hover:text-blue-200"
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            )
                        )}
                    </ul>
                    <ul className="flex flex-col md:flex-row gap-2 md:gap-6 text-sm ">
                        <li>
                            <Link href="/login" className="block py-2 hover:text-blue-200">Login</Link>
                        </li>
                        <li>
                            <Link href="/register" className="block py-2 hover:text-blue-200">Register</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
