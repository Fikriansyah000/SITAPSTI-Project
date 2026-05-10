import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps, DashboardStats } from '@/types';
import { useEffect, useRef, useState } from 'react';

export default function Dashboard({
    auth,
    stats
}: PageProps<{ stats: DashboardStats }>) {
    const user = auth.user!;
    
    // Extracted logic for stats safely
    const totalWorking = stats.percent_working || 0;
    const totalStudying = stats.percent_studying || 0;
    const totalEntrepreneur = stats.percent_entrepreneur || 0;
    const totalAlumni = stats.total_alumni || 0;

    // State for animated counting numbers
    const [counts, setCounts] = useState({
        alumni: 0,
        working: 0,
        studying: 0,
        entrepreneur: 0
    });

    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        // Number counting animation
        const animateValue = (start: number, end: number, duration: number, key: string) => {
            if (end === 0) return;
            let startTimestamp: number | null = null;
            const step = (timestamp: number) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                // easeOutQuart
                const easeProgress = 1 - Math.pow(1 - progress, 4);
                
                setCounts(prev => ({
                    ...prev,
                    [key]: Math.floor(easeProgress * (end - start) + start)
                }));
                
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    setCounts(prev => ({ ...prev, [key]: end }));
                }
            };
            window.requestAnimationFrame(step);
        };

        // Scroll reveal animation
        observerRef.current = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-10');
                    
                    // Trigger number animation when stats section is visible
                    if (entry.target.id === 'stats-section') {
                        animateValue(0, totalWorking, 2000, 'working');
                        animateValue(0, totalStudying, 2000, 'studying');
                        animateValue(0, totalEntrepreneur, 2000, 'entrepreneur');
                    }
                    if (entry.target.id === 'hero-section') {
                        animateValue(0, totalAlumni, 2000, 'alumni');
                    }
                    
                    observerRef.current?.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const hiddenElements = document.querySelectorAll('.reveal-on-scroll');
        hiddenElements.forEach(el => observerRef.current?.observe(el));

        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [totalAlumni, totalWorking, totalStudying, totalEntrepreneur]);

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="mx-auto max-w-7xl font-sans">
                {/* Hero Section */}
                <section id="hero-section" className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out relative mb-12 overflow-hidden rounded-[24px] bg-gradient-to-br from-navy via-[#1e3a8a] to-blue p-8 text-white shadow-2xl lg:p-12">
                    {/* Decorative Background Elements */}
                    <div className="absolute -right-[10%] -top-[20%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.2)_0%,rgba(125,211,252,0)_70%)] animate-pulse" style={{ animationDuration: '4s' }}></div>
                    <div className="absolute -bottom-[20%] left-[5%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2)_0%,rgba(56,189,248,0)_70%)]"></div>
                    <div className="absolute top-[20%] left-[40%] h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_70%)]"></div>

                    <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                            <div className="inline-block px-3 py-1 bg-white/10 rounded-full border border-white/20 backdrop-blur-sm text-sm font-medium mb-4">
                                <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-green-400 mr-2"></span> Sistem Aktif
                            </div>
                            <h1 className="mb-3 text-3xl font-bold md:text-5xl leading-tight">Selamat Datang, <br/><span className="text-brand-sky">{user.nama_lengkap}!</span></h1>
                            <p className="mb-8 max-w-2xl text-lg text-blue-100 opacity-90">
                                Pantau perkembangan karier alumni jurusan dan kontribusikan data
                                Anda untuk kemajuan institusi.
                            </p>

                            <div className="flex gap-10">
                                <div>
                                    <span className="block text-4xl font-extrabold text-white">{counts.alumni}</span>
                                    <span className="text-sm text-blue-200 font-medium tracking-wide uppercase mt-1 block">Alumni Terdaftar</span>
                                </div>
                                <div>
                                    <span className="block text-4xl font-extrabold text-white">Online</span>
                                    <span className="text-sm text-blue-200 font-medium tracking-wide uppercase mt-1 block">Status Koneksi</span>
                                </div>
                            </div>
                        </div>

                        <div className="min-w-[300px] rounded-[20px] border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.1)] transform transition-transform hover:scale-105 duration-300">
                            <div className="mb-5 flex items-center gap-4 border-b border-white/15 pb-5">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white shadow-lg bg-gradient-to-br from-blue-light to-blue text-2xl font-bold text-white relative">
                                    {user.nama_lengkap.charAt(0).toUpperCase()}
                                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 border-2 border-navy rounded-full"></div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{user.nama_lengkap}</h3>
                                    <span className="inline-block mt-1 px-2 py-0.5 bg-brand-sky/20 text-brand-sky rounded text-xs font-semibold uppercase tracking-wider">{user.role}</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Link
                                    href={route('profile.edit')}
                                    className="flex-1 rounded-xl bg-white text-navy py-2.5 text-center text-sm font-bold shadow-md transition-all hover:-translate-y-1 hover:shadow-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                                >
                                    <i className="fas fa-user-edit"></i> Edit Profil
                                </Link>
                                {user.role === 'alumni' && (
                                    <Link
                                        href={route('careers.index')}
                                        className="flex-1 rounded-xl border border-white/30 bg-transparent py-2.5 text-center text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-white/10 flex items-center justify-center gap-2"
                                    >
                                        <i className="fas fa-briefcase"></i> Lihat Karier
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="mb-16">
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-100 ease-out mb-10 text-center">
                        <h2 className="relative inline-block pb-3 text-3xl font-bold text-navy after:absolute after:bottom-0 after:left-1/2 after:h-1.5 after:w-20 after:-translate-x-1/2 after:rounded-full after:bg-blue">
                            Informasi Data Alumni
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-gray-500 text-lg">
                            Akses berbagai informasi terkait alumni dan lihat perkembangan terbaru
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-200 ease-out group relative z-10 overflow-hidden rounded-[20px] bg-white p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue/5 rounded-bl-[100px] -z-10 transition-transform duration-500 group-hover:scale-110"></div>
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-light to-blue shadow-lg shadow-blue/20 text-2xl text-white transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                💼
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-navy group-hover:text-blue transition-colors">Riwayat Pekerjaan</h3>
                            <p className="mb-6 text-gray-500 leading-relaxed">
                                Data karir dan riwayat pekerjaan yang saat ini ditekuni oleh alumni.
                            </p>
                            <Link href={route('alumni.index')} className="inline-flex items-center text-sm font-bold text-blue bg-blue/5 px-4 py-2 rounded-full transition-all duration-300 group-hover:bg-blue group-hover:text-white">
                                Pelajari Lebih Lanjut <i className="fas fa-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
                            </Link>
                        </div>

                        <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-300 ease-out group relative z-10 overflow-hidden rounded-[20px] bg-white p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-sky/10 rounded-bl-[100px] -z-10 transition-transform duration-500 group-hover:scale-110"></div>
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-brand-sky shadow-lg shadow-brand-sky/20 text-2xl text-white transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                                🎓
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-navy group-hover:text-blue transition-colors">Studi Lanjut</h3>
                            <p className="mb-6 text-gray-500 leading-relaxed">
                                Informasi alumni yang menempuh jenjang pendidikan yang lebih tinggi.
                            </p>
                            <Link href={route('alumni.index')} className="inline-flex items-center text-sm font-bold text-blue bg-blue/5 px-4 py-2 rounded-full transition-all duration-300 group-hover:bg-blue group-hover:text-white">
                                Pelajari Lebih Lanjut <i className="fas fa-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
                            </Link>
                        </div>

                        <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-400 ease-out group relative z-10 overflow-hidden rounded-[20px] bg-white p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-[100px] -z-10 transition-transform duration-500 group-hover:scale-110"></div>
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 shadow-lg shadow-orange-500/20 text-2xl text-white transform transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                                💡
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-navy group-hover:text-blue transition-colors">Wirausaha</h3>
                            <p className="mb-6 text-gray-500 leading-relaxed">
                                Data alumni yang mengembangkan usaha dan bisnis pasca kelulusan.
                            </p>
                            <Link href={route('alumni.index')} className="inline-flex items-center text-sm font-bold text-blue bg-blue/5 px-4 py-2 rounded-full transition-all duration-300 group-hover:bg-blue group-hover:text-white">
                                Pelajari Lebih Lanjut <i className="fas fa-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Survey Section */}
                <section className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out relative mb-16 overflow-hidden rounded-[24px] bg-gradient-to-r from-blue-sky to-blue p-12 text-center text-white shadow-xl">
                    <div className="absolute -right-[50px] -top-[50px] h-[250px] w-[250px] rounded-full border-[20px] border-white/10"></div>
                    <div className="absolute -bottom-[50px] -left-[50px] h-[200px] w-[200px] rounded-full border-[15px] border-white/10"></div>
                    
                    <div className="relative z-10 mx-auto max-w-3xl">
                        <div className="inline-block mb-4 text-4xl bg-white/20 p-4 rounded-full backdrop-blur-sm shadow-inner"><i className="fas fa-clipboard-list"></i></div>
                        <h2 className="mb-4 text-3xl font-bold tracking-tight">Panduan Pengisian Survey</h2>
                        <p className="mb-8 text-lg leading-relaxed text-blue-50">
                            Berkontribusilah pada pengembangan program studi dengan melengkapi
                            data survei alumni. Data Anda sangat berharga untuk evaluasi dan
                            peningkatan kualitas pendidikan.
                        </p>
                        <Link
                            href={route('surveys.index')}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-blue shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:scale-105"
                        >
                            {user.role === 'alumni' ? 'Isi Survey Sekarang' : 'Kelola Survey'} <i className="fas fa-arrow-right"></i>
                        </Link>
                    </div>
                </section>

                {/* Statistics Section */}
                <section id="stats-section" className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out mb-12">
                    <div className="mb-10 text-center">
                        <h2 className="mb-2 text-3xl font-bold text-navy">Statistik Alumni</h2>
                        <p className="text-gray-500 text-lg">Rangkuman data sebaran karir alumni saat ini</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                        <div className="group relative overflow-hidden rounded-3xl bg-white p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue to-brand-sky transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <div className="mb-4 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue to-brand-sky tabular-nums">
                                {counts.working}<span className="text-2xl ml-1">%</span>
                            </div>
                            <div className="text-lg font-semibold text-gray-600 uppercase tracking-wide">Bekerja</div>
                        </div>

                        <div className="group relative overflow-hidden rounded-3xl bg-white p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-sky to-green-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <div className="mb-4 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-sky to-green-400 tabular-nums">
                                {counts.studying}<span className="text-2xl ml-1">%</span>
                            </div>
                            <div className="text-lg font-semibold text-gray-600 uppercase tracking-wide">Studi Lanjut</div>
                        </div>

                        <div className="group relative overflow-hidden rounded-3xl bg-white p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <div className="mb-4 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 tabular-nums">
                                {counts.entrepreneur}<span className="text-2xl ml-1">%</span>
                            </div>
                            <div className="text-lg font-semibold text-gray-600 uppercase tracking-wide">Wirausaha</div>
                        </div>
                    </div>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
