
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-emerald-100 bg-white/80 backdrop-blur-md">
            <div className="container relative mx-auto flex h-16 items-center justify-between px-2 lg:h-24 lg:px-4">

                {/* Logos Section - Left */}
                <div className="flex items-center gap-2 lg:gap-6">
                    <div className="relative h-[35px] w-[35px] overflow-hidden rounded-full border-2 border-emerald-50 shadow-sm lg:h-[55px] lg:w-[55px] bg-emerald-800">
                        <Image
                            src="/assets/Logo_IPB.png"
                            alt="Logo IPB"
                            fill
                            className="object-contain p-1"
                        />
                    </div>
                    <div className="relative h-[35px] w-[35px] overflow-hidden rounded-full border-2 border-slate-100 shadow-sm lg:h-[55px] lg:w-[55px]">
                        <Image
                            src="/assets/Logo_ITB.png"
                            alt="Logo ITB"
                            fill
                            className="object-contain p-1"
                        />
                    </div>
                    <div className="relative h-[35px] w-[35px] overflow-hidden rounded-full border-2 border-slate-100 shadow-sm lg:h-[55px] lg:w-[55px]">
                        <Image
                            src="/assets/Logo_UGM.jpg"
                            alt="Logo UGM"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* Center Title - Absolutely Centered */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform text-center">
                    <Link href="/">
                        <h1 className="bg-gradient-to-r from-emerald-800 via-green-500 to-lime-400 bg-clip-text text-2xl font-extrabold tracking-[0.12em] text-transparent drop-shadow-sm transition-all hover:opacity-90 lg:text-5xl lg:tracking-[0.18em]">
                            AGRITONIC
                        </h1>
                    </Link>
                </div>

                {/* Right Section - Hamburger Menu */}
                <div className="relative flex items-center">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-emerald-50 hover:text-emerald-600 focus:outline-none"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                    {/* Dropdown Menu */}
                    {isMenuOpen && (
                        <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-emerald-100 bg-white py-2 shadow-xl backdrop-blur-xl">
                            <Link
                                href="/"
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                🏠 Beranda
                            </Link>
                            <Link
                                href="/simulation"
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                ⚗️ Simulasi
                            </Link>
                            <Link
                                href="/distribution"
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                🚛 Distribusi
                            </Link>
                            <Link
                                href="/about"
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                📖 Metodologi
                            </Link>
                            <Link
                                href="/documentation"
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                📄 Dokumentasi
                            </Link>
                            <Link
                                href="/team"
                                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                👥 Tim Kami
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
