import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { AlumniProfile, PageProps, PaginatedData } from '@/types';
import { useState } from 'react';

interface AlumniIndexProps extends PageProps {
    alumni: PaginatedData<AlumniProfile>;
    filters: { search?: string; angkatan?: string };
    angkatanList: number[];
}

export default function AlumniIndex({ alumni, filters, angkatanList }: AlumniIndexProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [selectedAlumni, setSelectedAlumni] = useState<AlumniProfile | null>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(route('alumni.index'), { search, angkatan: filters.angkatan }, { preserveState: true });
    };

    const handleFilter = (angkatan: string) => {
        router.get(route('alumni.index'), { search: filters.search, angkatan: angkatan || undefined }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-navy">Pencarian Alumni</h2>}>
            <Head title="Data Alumni" />

            <div className="py-8 font-sans bg-brand-gray-light min-h-screen">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    
                    {/* Search & Filter Bar */}
                    <div className="mb-10 bg-white p-4 rounded-full shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between border border-gray-100">
                        <form onSubmit={handleSearch} className="flex w-full sm:w-2/3 items-center bg-gray-50 rounded-full px-4 border border-gray-200 focus-within:ring-2 focus-within:ring-blue focus-within:border-transparent transition-all">
                            <i className="fas fa-search text-gray-400"></i>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama alumni..."
                                className="w-full bg-transparent border-none focus:ring-0 text-gray-700 py-3"
                            />
                        </form>
                        
                        <div className="flex w-full sm:w-1/3 gap-3">
                            <select
                                value={filters.angkatan || ''}
                                onChange={(e) => handleFilter(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 px-4 text-gray-700 focus:ring-2 focus:ring-blue focus:border-transparent transition-all cursor-pointer"
                            >
                                <option value="">Semua Angkatan</option>
                                {angkatanList.map((a) => (
                                    <option key={a} value={a}>{a}</option>
                                ))}
                            </select>
                            
                            <button
                                onClick={handleSearch}
                                className="bg-gradient-to-r from-blue to-blue-sky text-white px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all w-32"
                            >
                                Cari
                            </button>
                        </div>
                    </div>

                    {/* Alumni Grid */}
                    {alumni.data.length === 0 ? (
                        <div className="rounded-3xl border border-gray-200 bg-white p-16 text-center shadow-sm">
                            <div className="text-6xl text-gray-300 mb-4"><i className="fas fa-search"></i></div>
                            <p className="text-xl text-navy font-semibold">Tidak ada alumni ditemukan.</p>
                            <p className="text-gray-500 mt-2">Coba sesuaikan kata kunci pencarian atau filter angkatan.</p>
                        </div>
                    ) : (
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {alumni.data.map((alum, idx) => (
                                <div
                                    key={alum.user_id}
                                    onClick={() => setSelectedAlumni(alum)}
                                    className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 flex flex-col"
                                    style={{ animation: `fadeIn 0.5s ease-out ${idx * 0.1}s both` }}
                                >
                                    <div className="h-24 bg-gradient-to-br from-[#dce6f5] to-[#f0f5fc] w-full relative">
                                        <div className="absolute -bottom-10 inset-x-0 flex justify-center">
                                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white border-4 border-white shadow-md overflow-hidden text-2xl font-bold text-blue">
                                                {/* If no image, show initial */}
                                                <div className="w-full h-full bg-gradient-to-br from-blue to-brand-sky text-white flex items-center justify-center">
                                                    {alum.nama_lengkap.charAt(0).toUpperCase()}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-14 pb-6 px-6 text-center flex-1 flex flex-col">
                                        <h3 className="truncate text-lg font-bold text-navy mb-1 group-hover:text-blue transition-colors">
                                            {alum.nama_lengkap}
                                        </h3>
                                        <p className="text-sm font-semibold text-blue bg-blue/10 rounded-full px-3 py-1 inline-block mx-auto mb-3">
                                            Angkatan {alum.angkatan || '-'}
                                        </p>
                                        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                            <i className="fas fa-briefcase text-gray-400 mr-2"></i>
                                            {alum.Career_now}
                                        </p>
                                        
                                        <div className="mt-auto">
                                            <button className="w-full py-2.5 rounded-full border border-blue text-blue font-medium hover:bg-blue hover:text-white transition-colors">
                                                Lihat Profil
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {alumni.last_page > 1 && (
                        <div className="mt-12 flex justify-center gap-2">
                            {alumni.links.map((link, idx) => {
                                // Skip prev/next labels with symbols
                                let label = link.label;
                                if (label.includes('&laquo;')) label = '«';
                                if (label.includes('&raquo;')) label = '»';
                                
                                return (
                                    <Link
                                        key={idx}
                                        href={link.url || '#'}
                                        className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-all ${
                                            link.active
                                                ? 'bg-blue text-white shadow-md'
                                                : link.url
                                                  ? 'bg-white text-gray-600 hover:bg-gray-100 hover:text-blue border border-gray-200'
                                                  : 'cursor-not-allowed bg-transparent text-gray-400'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: label }}
                                        preserveState
                                    />
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Popup */}
            {selectedAlumni && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm" onClick={() => setSelectedAlumni(null)}>
                    <div 
                        className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative animate-fadeInUp" 
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button 
                            onClick={() => setSelectedAlumni(null)}
                            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors z-10"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                        
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue to-blue-sky p-8 text-center relative">
                            <div className="flex h-24 w-24 mx-auto items-center justify-center rounded-full bg-white shadow-lg overflow-hidden text-3xl font-bold text-blue border-4 border-white">
                                {selectedAlumni.nama_lengkap.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="mt-4 text-2xl font-bold text-white">{selectedAlumni.nama_lengkap}</h2>
                            <p className="text-blue-100">Angkatan {selectedAlumni.angkatan || '-'}</p>
                        </div>
                        
                        {/* Body */}
                        <div className="p-8 space-y-5">
                            <div className="flex items-start">
                                <div className="w-10 flex justify-center text-gray-400 mt-1"><i className="fas fa-envelope"></i></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Email</p>
                                    <p className="text-navy font-medium">{selectedAlumni.email}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start">
                                <div className="w-10 flex justify-center text-gray-400 mt-1"><i className="fas fa-phone"></i></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Nomor Telepon</p>
                                    <p className="text-navy font-medium">{selectedAlumni.nomor_telepon || '-'}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-10 flex justify-center text-gray-400 mt-1"><i className="fas fa-briefcase"></i></div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Pekerjaan</p>
                                    <p className="text-navy font-medium">{selectedAlumni.Career_now}</p>
                                </div>
                            </div>

                            <div className="pt-6 mt-2 border-t border-gray-100 flex justify-center">
                                {selectedAlumni.link_linkedin && selectedAlumni.link_linkedin !== 'Belum tersedia' && selectedAlumni.link_linkedin !== '-' ? (
                                    <a 
                                        href={selectedAlumni.link_linkedin} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-3 bg-[#0077b5] hover:bg-[#006097] text-white rounded-full font-medium transition-colors shadow-md"
                                    >
                                        <i className="fab fa-linkedin text-xl"></i> Lihat Profil LinkedIn
                                    </a>
                                ) : (
                                    <div className="flex items-center justify-center gap-2 w-full py-3 bg-gray-100 text-gray-400 rounded-full font-medium cursor-not-allowed">
                                        <i className="fab fa-linkedin text-xl"></i> LinkedIn Belum Tersedia
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
