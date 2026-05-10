import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { PageProps } from '@/types';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: React.ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user!;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-[#f4f6fc] text-slate-800 font-sans">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-blue-pastel px-4 sm:px-6 lg:px-8 py-3 shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <div className="flex items-center">
                        <Link href={route('dashboard')}>
                            <img src="/images/sitapsti.png" alt="SITAPSTI" className="h-12 object-contain" />
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden space-x-8 sm:flex sm:items-center">
                        <Link
                            href={route('dashboard')}
                            className={`font-semibold transition-colors duration-300 hover:text-blue ${route().current('dashboard') ? 'text-blue border-b-2 border-blue pb-1' : 'text-navy'}`}
                        >
                            Beranda
                        </Link>
                        <Link
                            href={route('alumni.index')}
                            className={`font-semibold transition-colors duration-300 hover:text-blue ${route().current('alumni.*') ? 'text-blue border-b-2 border-blue pb-1' : 'text-navy'}`}
                        >
                            Informasi Data Alumni
                        </Link>
                        <Link
                            href={route('surveys.index')}
                            className={`font-semibold transition-colors duration-300 hover:text-blue ${route().current('surveys.*') ? 'text-blue border-b-2 border-blue pb-1' : 'text-navy'}`}
                        >
                            Survey
                        </Link>
                        <Link
                            href={route('statistics.index')}
                            className={`font-semibold transition-colors duration-300 hover:text-blue ${route().current('statistics.*') ? 'text-blue border-b-2 border-blue pb-1' : 'text-navy'}`}
                        >
                            Statistik
                        </Link>
                        {user.role === 'alumni' && (
                            <Link
                                href={route('careers.index')}
                                className={`font-semibold transition-colors duration-300 hover:text-blue ${route().current('careers.*') ? 'text-blue border-b-2 border-blue pb-1' : 'text-navy'}`}
                            >
                                Informasi Career
                            </Link>
                        )}
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="rounded-full bg-blue px-5 py-2 font-bold text-white transition-colors duration-300 hover:bg-blue-600"
                        >
                            Logout
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex items-center sm:hidden">
                        <button
                            onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                            className="inline-flex items-center justify-center rounded-md p-2 text-navy hover:bg-white/20 focus:bg-white/20 focus:outline-none transition duration-150 ease-in-out"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path
                                    className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                                <path
                                    className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                <div className={(showingNavigationDropdown ? 'block' : 'hidden') + ' sm:hidden mt-4'}>
                    <div className="space-y-1 pb-3 pt-2">
                        <Link href={route('dashboard')} className="block py-2 text-navy font-semibold hover:text-blue">Beranda</Link>
                        <Link href={route('alumni.index')} className="block py-2 text-navy font-semibold hover:text-blue">Informasi Data Alumni</Link>
                        <Link href={route('surveys.index')} className="block py-2 text-navy font-semibold hover:text-blue">Survey</Link>
                        <Link href={route('statistics.index')} className="block py-2 text-navy font-semibold hover:text-blue">Statistik</Link>
                        {user.role === 'alumni' && (
                            <Link href={route('careers.index')} className="block py-2 text-navy font-semibold hover:text-blue">Informasi Career</Link>
                        )}
                        <Link href={route('logout')} method="post" as="button" className="block w-full text-left py-2 mt-2 font-bold text-red-600">Logout</Link>
                    </div>
                </div>
            </nav>

            {/* Content */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="mt-auto bg-navy px-4 py-12 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                        <div className="md:col-span-1">
                            <img src="/images/sitapsti.png" alt="SITAPSTI" className="mb-4 h-10" />
                            <p className="text-sm leading-relaxed opacity-85">
                                SITAPSTI adalah sistem informasi tracer study untuk alumni jurusan. 
                                Platform ini membantu mendata perkembangan karier alumni dan menjadi 
                                jembatan antara alumni dengan institusi.
                            </p>
                        </div>
                        <div>
                            <h4 className="mb-4 font-semibold relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-8 after:bg-blue-light">Tautan</h4>
                            <ul className="space-y-2 text-sm opacity-85">
                                <li><Link href={route('dashboard')} className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Beranda</Link></li>
                                <li><Link href={route('alumni.index')} className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Informasi Data Alumni</Link></li>
                                <li><Link href={route('surveys.index')} className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Survey</Link></li>
                                <li><Link href={route('statistics.index')} className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Statistik</Link></li>
                                {user.role === 'alumni' && (
                                    <li><Link href={route('careers.index')} className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Informasi Career</Link></li>
                                )}
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 font-semibold relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-8 after:bg-blue-light">Kontak</h4>
                            <ul className="space-y-2 text-sm opacity-85">
                                <li>Email: alumni@sitapsti.ac.id</li>
                                <li>Telepon: +62 21 1234 5678</li>
                                <li>Alamat: Jl. Pendidikan No. 123 Jakarta</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 font-semibold relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-8 after:bg-blue-light">Media Sosial</h4>
                            <ul className="space-y-2 text-sm opacity-85">
                                <li><a href="#" className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Instagram</a></li>
                                <li><a href="#" className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">LinkedIn</a></li>
                                <li><a href="#" className="hover:text-brand-sky hover:translate-x-1 inline-block transition-all duration-300">Twitter</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs opacity-70">
                        <p>&copy; 2025 SITAPSTI - Sistem Informasi Tracer Alumni. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
