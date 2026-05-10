import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useEffect, useState } from 'react';

declare global {
    interface Window {
        particlesJS: (tagId: string, options: any) => void;
    }
}

export default function Landing({ auth }: PageProps) {
    const [scrolled, setScrolled] = useState(false);
    const [activeGuide, setActiveGuide] = useState(1);
    const [activeAlumni, setActiveAlumni] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        
        // Setup Intersection Observer for reveal animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-10', 'translate-y-20', '-translate-x-10', 'translate-x-10');
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
            observer.observe(el);
        });

        // Initialize particles if function is available
        if (typeof window !== 'undefined' && window.particlesJS) {
            window.particlesJS('particles-js', {
                "particles": {
                    "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                    "color": { "value": "#3b82f6" },
                    "shape": { "type": "circle" },
                    "opacity": { "value": 0.5, "random": false },
                    "size": { "value": 3, "random": true },
                    "line_linked": { "enable": true, "distance": 150, "color": "#3b82f6", "opacity": 0.4, "width": 1 },
                    "move": { "enable": true, "speed": 3, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
                },
                "interactivity": {
                    "detect_on": "canvas",
                    "events": {
                        "onhover": { "enable": true, "mode": "grab" },
                        "onclick": { "enable": true, "mode": "push" },
                        "resize": true
                    },
                    "modes": {
                        "grab": { "distance": 140, "line_linked": { "opacity": 1 } },
                        "push": { "particles_nb": 4 }
                    }
                },
                "retina_detect": true
            });
        }

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    const toggleNav = () => {
        const menu = document.getElementById('nav-menu');
        if (menu) {
            menu.classList.toggle('hidden');
            menu.classList.toggle('flex');
        }
    };

    return (
        <div className="font-sans text-navy bg-brand-gray-light overflow-x-hidden scroll-smooth">
            <Head title="SITAPSTI - Tracker Alumni" />

            {/* Navbar */}
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-gray-light/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-4'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center max-w-7xl">
                    <div className="flex items-center">
                        <img src="/images/sitapsti.png" alt="SITAPSTI" className="h-12 mr-2" />
                    </div>
                    <div className="md:hidden flex flex-col cursor-pointer gap-1" onClick={toggleNav}>
                        <span className="w-6 h-1 bg-navy rounded"></span>
                        <span className="w-6 h-1 bg-navy rounded"></span>
                        <span className="w-6 h-1 bg-navy rounded"></span>
                    </div>
                    <nav id="nav-menu" className="hidden md:flex flex-col md:flex-row absolute md:relative top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none items-center">
                        <ul className="flex flex-col md:flex-row items-center w-full">
                            <li><a href="#beranda" className="block py-4 md:py-2 px-4 font-medium text-navy relative group">Beranda<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-blue-sky transition-all duration-300 group-hover:w-full"></span></a></li>
                            <li><a href="#tentang" className="block py-4 md:py-2 px-4 font-medium text-navy relative group">Tentang<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-blue-sky transition-all duration-300 group-hover:w-full"></span></a></li>
                            <li><a href="#fitur" className="block py-4 md:py-2 px-4 font-medium text-navy relative group">Fitur<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-blue-sky transition-all duration-300 group-hover:w-full"></span></a></li>
                            <li><a href="#panduan" className="block py-4 md:py-2 px-4 font-medium text-navy relative group">Panduan<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-blue-sky transition-all duration-300 group-hover:w-full"></span></a></li>
                            <li><a href="#alumni" className="block py-4 md:py-2 px-4 font-medium text-navy relative group">Alumni<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-blue-sky transition-all duration-300 group-hover:w-full"></span></a></li>
                            <li><a href="#kontak" className="block py-4 md:py-2 px-4 font-medium text-navy relative group mb-4 md:mb-0">Kontak<span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue to-blue-sky transition-all duration-300 group-hover:w-full"></span></a></li>
                            <li className="ml-0 md:ml-4 pb-4 md:pb-0">
                                {auth.user ? (
                                    <Link href={route('dashboard')} className="inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-blue to-blue-sky text-white rounded-full font-semibold shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                                        Dashboard <i className="fas fa-arrow-right ml-2"></i>
                                    </Link>
                                ) : (
                                    <Link href={route('login')} className="inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-blue to-blue-sky text-white rounded-full font-semibold shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                                        Login <i className="fas fa-sign-in-alt ml-2"></i>
                                    </Link>
                                )}
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section id="beranda" className="relative h-screen flex items-center justify-center bg-brand-gray-light overflow-hidden pt-20">
                <div className="absolute inset-0 bg-gradient-to-b from-blue/5 to-transparent z-0"></div>
                
                {/* Particles container */}
                <div id="particles-js" className="absolute inset-0 z-0"></div>

                <div className="relative z-10 text-center max-w-3xl px-6 pointer-events-none">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-navy leading-tight pointer-events-auto">
                        Selamat Datang di <span className="bg-gradient-to-r from-blue to-blue-sky bg-clip-text text-transparent">SITAPSTI</span>
                    </h1>
                    <p className="text-xl text-brand-gray-dark mb-2 pointer-events-auto">
                        Telusuri perjalanan dan kontribusi alumni jurusan PSTI
                    </p>
                    <p className="text-lg text-brand-gray-dark mb-8 pointer-events-auto">Universitas Pendidikan Indonesia</p>
                    <a href="#alumni" className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue to-blue-sky text-white rounded-full font-semibold text-lg shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group pointer-events-auto">
                        Telusuri Sekarang <i className="fas fa-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
                    </a>
                </div>
            </section>

            {/* About Section */}
            <section id="tentang" className="py-24 relative">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <h2 className="text-4xl font-bold text-navy mb-4">Tentang SITAPSTI</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-blue to-blue-sky mx-auto rounded-full"></div>
                    </div>
                    
                    <div className="flex flex-col md:flex-row items-center justify-between gap-16">
                        <div className="flex-1 md:pr-8 reveal-on-scroll opacity-0 -translate-x-10 transition-all duration-1000 ease-out delay-200">
                            <h3 className="text-3xl font-bold mb-6 text-navy">
                                Sistem Informasi <span className="bg-gradient-to-r from-blue to-blue-sky bg-clip-text text-transparent">Tracer Study</span>
                            </h3>
                            <p className="mb-6 text-brand-gray-dark text-lg leading-relaxed">
                                SITAPSTI merupakan sistem informasi terintegrasi yang dirancang
                                untuk memantau dan menganalisis perkembangan karir alumni jurusan
                                Pendidikan Sistem dan Teknologi Informasi (PSTI) Universitas
                                Pendidikan Indonesia.
                            </p>
                            <p className="mb-8 text-brand-gray-dark text-lg leading-relaxed">
                                Dengan SITAPSTI, jurusan dapat memperoleh data komprehensif
                                tentang perkembangan karier alumni yang dapat digunakan untuk
                                evaluasi dan pengembangan kurikulum.
                            </p>
                            <div className="flex gap-8 mt-8">
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue mb-2">500+</div>
                                    <span className="text-brand-gray-dark font-medium">Alumni</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 flex justify-center reveal-on-scroll opacity-0 translate-x-10 transition-all duration-1000 ease-out delay-400">
                            <div className="relative w-72 h-72 rounded-full overflow-hidden shadow-2xl transition-transform duration-500 hover:-translate-y-2 flex items-center justify-center bg-white border-4 border-white">
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue to-brand-sky animate-spin" style={{ animationDuration: '10s' }}></div>
                                <img src="/images/logo.png" alt="SITAPSTI Logo" className="relative w-64 h-64 object-cover rounded-full z-10 bg-white" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="fitur" className="py-24 bg-white relative">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <h2 className="text-4xl font-bold text-navy mb-4">Fitur Utama</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-blue to-blue-sky mx-auto rounded-full mb-6"></div>
                        <p className="text-brand-gray-dark text-lg max-w-2xl mx-auto">
                            Eksplorasi berbagai fitur yang kami tawarkan untuk memudahkan pengelolaan data alumni
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: 'fa-database', title: 'Data Alumni', desc: 'Basis data lengkap tentang profil dan karier alumni PSTI yang mudah diakses dan diperbarui.' },
                            { icon: 'fa-chart-line', title: 'Karier Alumni', desc: 'Sistem survei komprehensif untuk pelacakan karier alumni dengan analisis otomatis.' },
                            { icon: 'fa-chart-pie', title: 'Statistik', desc: 'Visualisasi data interaktif untuk memahami tren dan pola karier alumni PSTI.' },
                            { icon: 'fa-network-wired', title: 'Jaringan Alumni', desc: 'Platform untuk membangun koneksi dan kolaborasi antar alumni PSTI.' }
                        ].map((fitur, idx) => (
                            <div key={idx} className="group bg-white p-10 rounded-3xl text-center relative overflow-hidden z-10 shadow-lg border border-slate-100 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl reveal-on-scroll opacity-0 translate-y-10" style={{ transitionDelay: `${idx * 150}ms` }}>
                                <div className="absolute inset-0 bg-gradient-to-br from-blue to-blue-sky opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                                <div className="text-4xl text-blue mb-6 transition-colors duration-500 group-hover:text-white">
                                    <i className={`fas ${fitur.icon}`}></i>
                                </div>
                                <h3 className="text-xl font-semibold mb-4 text-navy transition-colors duration-500 group-hover:text-white">{fitur.title}</h3>
                                <p className="text-brand-gray-dark transition-colors duration-500 group-hover:text-blue-100">{fitur.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Guide Section */}
            <section id="panduan" className="py-24 bg-navy text-white relative">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <h2 className="text-4xl font-bold mb-4">Panduan Pengisian Tracer Study</h2>
                        <div className="w-20 h-1 bg-white mx-auto rounded-full mb-6"></div>
                        <p className="text-brand-gray-light text-lg max-w-2xl mx-auto">
                            Ikuti langkah-langkah berikut untuk mengisi Tracer Study dengan mudah dan benar
                        </p>
                    </div>
                    
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1 w-full reveal-on-scroll opacity-0 -translate-x-10 transition-all duration-1000 ease-out delay-200">
                            <div className="flex flex-col gap-6">
                                {[
                                    { num: 1, title: 'Login ke Akun', desc: 'Masuk dengan menggunakan akun Alumni yang telah terdaftar.' },
                                    { num: 2, title: 'Mulai Survey', desc: 'Klik tombol Isi Survey untuk memulai proses pengisian data.' },
                                    { num: 3, title: 'Isi Formulir', desc: 'Lengkapi semua bagian formulir dengan data yang akurat dan terkini.' },
                                    { num: 4, title: 'Kirim Data', desc: 'Periksa kembali data yang dimasukkan, lalu klik Submit untuk mengirim.' },
                                ].map((step) => (
                                    <div 
                                        key={step.num}
                                        className={`flex items-start p-6 rounded-xl cursor-pointer transition-all duration-300 ${activeGuide === step.num ? 'bg-white/20 translate-x-2' : 'bg-white/10 hover:bg-white/20 hover:translate-x-2'}`}
                                        onClick={() => setActiveGuide(step.num)}
                                    >
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue to-blue-sky flex items-center justify-center text-xl font-bold mr-4 shrink-0 shadow-lg">
                                            {step.num}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
                                            <p className="text-blue-100">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 w-full reveal-on-scroll opacity-0 translate-x-10 transition-all duration-1000 ease-out delay-400">
                            <div className="bg-white/10 rounded-3xl overflow-hidden relative h-[400px] shadow-2xl flex items-center justify-center p-6 border border-white/10">
                                {[1, 2, 3, 4].map((num) => (
                                    <div 
                                        key={num}
                                        className={`absolute inset-0 p-4 flex items-center justify-center transition-opacity duration-500 ${activeGuide === num ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                                    >
                                        <img src={`/images/Panduan${num}.jpg`} alt={`Panduan ${num}`} className="max-w-full max-h-full object-contain rounded-xl shadow-lg" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Alumni Showcase */}
            <section id="alumni" className="py-24 bg-brand-gray-light">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <h2 className="text-4xl font-bold text-navy mb-4">Alumni Showcase</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-blue to-blue-sky mx-auto rounded-full mb-6"></div>
                        <p className="text-brand-gray-dark text-lg max-w-2xl mx-auto">
                            Kisah inspiratif dan perjalanan karier alumni PSTI
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8">
                        {[
                            { name: 'Rizky N.', role: 'Software Engineer', company: 'Google' },
                            { name: 'Annisa P.', role: 'Data Analyst', company: 'BUMN' },
                            { name: 'Dimas W.', role: 'Pendidik dan Konsultan', company: 'Startup' },
                        ].map((alumni, idx) => (
                            <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 w-72 border border-slate-100 reveal-on-scroll opacity-0 translate-y-10" style={{ transitionDelay: `${idx * 150}ms` }}>
                                <div className="p-8 text-center">
                                    <div className="text-6xl text-brand-gray mb-4">
                                        <i className="fas fa-user-circle"></i>
                                    </div>
                                    <h4 className="text-xl font-bold text-navy mb-1">{alumni.name}</h4>
                                    <p className="text-blue font-semibold mb-1">{alumni.role}</p>
                                    <p className="text-brand-gray-dark text-sm mb-6">{alumni.company}</p>
                                    <div className="flex justify-center gap-4">
                                        <a href="#" className="w-10 h-10 rounded-full bg-brand-gray-light flex items-center justify-center text-navy hover:bg-blue hover:text-white transition-colors duration-300">
                                            <i className="fab fa-linkedin"></i>
                                        </a>
                                        <a href="#" className="w-10 h-10 rounded-full bg-brand-gray-light flex items-center justify-center text-navy hover:bg-blue hover:text-white transition-colors duration-300">
                                            <i className="fab fa-twitter"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Summary */}
            <section className="py-20 bg-gradient-to-r from-blue to-blue-sky text-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <div>
                            <div className="text-5xl mb-4 text-white/90"><i className="fas fa-graduation-cap"></i></div>
                            <div className="text-5xl font-bold mb-2">500+</div>
                            <div className="text-xl font-medium text-blue-100">Alumni Terdaftar</div>
                        </div>
                        <div>
                            <div className="text-5xl mb-4 text-white/90"><i className="fas fa-building"></i></div>
                            <div className="text-5xl font-bold mb-2">120+</div>
                            <div className="text-xl font-medium text-blue-100">Perusahaan Mitra</div>
                        </div>
                        <div>
                            <div className="text-5xl mb-4 text-white/90"><i className="fas fa-globe"></i></div>
                            <div className="text-5xl font-bold mb-2">25+</div>
                            <div className="text-xl font-medium text-blue-100">Negara</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section id="kontak" className="py-24 bg-navy text-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <h2 className="text-4xl font-bold mb-4">Tim Pengembang</h2>
                        <div className="w-20 h-1 bg-white mx-auto rounded-full mb-6"></div>
                        <p className="text-brand-gray-light text-lg max-w-2xl mx-auto">
                            Bertemu dengan tim di balik pengembangan SITAPSTI
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 mb-16">
                        {[
                            { name: 'Kinasti', role: 'Scrum Master' },
                            { name: 'Panca', role: 'QA Tester' },
                            { name: 'Sulis', role: 'Developer' },
                            { name: 'Nurul', role: 'Developer' },
                            { name: 'Fikriansyah', role: 'Product Owner' },
                        ].map((member, idx) => (
                            <div key={idx} className="bg-white/10 rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-2 hover:bg-white/20 w-48 reveal-on-scroll opacity-0 translate-y-10" style={{ transitionDelay: `${idx * 100}ms` }}>
                                <div className="text-5xl text-brand-gray-light mb-4"><i className="fas fa-user-circle"></i></div>
                                <h4 className="text-lg font-semibold mb-1">{member.name}</h4>
                                <p className="text-brand-gray-light text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-wrap justify-center gap-10 mb-12">
                        <div className="flex items-center gap-4">
                            <i className="fas fa-envelope text-2xl text-blue-light"></i>
                            <p>alumni@psti.upi.edu</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <i className="fas fa-phone text-2xl text-blue-light"></i>
                            <p>(022) 1234567</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <i className="fas fa-map-marker-alt text-2xl text-blue-light"></i>
                            <p>Jl. Veteran, Purwakarta</p>
                        </div>
                    </div>

                    <div className="flex justify-center gap-6">
                        {['facebook-f', 'twitter', 'instagram', 'linkedin-in'].map((social, idx) => (
                            <a key={idx} href="#" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue hover:text-white transition-all duration-300">
                                <i className={`fab fa-${social}`}></i>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-navy-dark text-white py-12 border-t border-white/10">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                        <div className="flex items-center gap-4">
                            <img src="/images/sitapsti.png" alt="SITAPSTI" className="h-10 opacity-80" />
                            <p className="text-sm opacity-70">Sistem Informasi Tracer Study PSTI</p>
                        </div>
                        <div className="text-sm opacity-60">
                            © 2025 SITAPSTI - Universitas Pendidikan Indonesia
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
