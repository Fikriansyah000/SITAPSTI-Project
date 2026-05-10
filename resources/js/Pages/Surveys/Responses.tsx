import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { SurveyResponse, Survey, PageProps } from '@/types';
import { useEffect, useRef } from 'react';

interface ResponsesProps extends PageProps {
    survey: Survey;
    responses: SurveyResponse[];
}

export default function SurveyResponses({ survey, responses }: ResponsesProps) {
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observerRef.current = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-10');
                    observerRef.current?.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const elements = document.querySelectorAll('.reveal-on-scroll');
        elements.forEach(el => observerRef.current?.observe(el));

        return () => observerRef.current?.disconnect();
    }, []);

    const formatDate = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-navy">Respons Survey</h2>}>
            <Head title={`Respons - ${survey.judul}`} />
            
            <div className="py-8 font-sans min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Back Button */}
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                        <Link href={route('surveys.index')} className="inline-flex items-center gap-2 text-blue hover:text-blue-sky font-semibold transition-colors">
                            <i className="fas fa-arrow-left"></i> Kembali ke Daftar Survey
                        </Link>
                    </div>

                    {/* Header Card */}
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-100 ease-out bg-gradient-to-br from-navy to-blue rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                        <div className="absolute -right-[10%] -top-[20%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_70%)]"></div>
                        <div className="absolute -bottom-[20%] left-[5%] h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.15)_0%,rgba(56,189,248,0)_70%)]"></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold mb-2">{survey.judul}</h3>
                                <p className="text-blue-200 opacity-90 mb-4">{survey.deskripsi || 'Tidak ada deskripsi'}</p>
                                
                                <div className="flex flex-wrap gap-4">
                                    <div className="flex items-center gap-2 text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                                        <i className="fas fa-calendar-alt text-brand-sky"></i>
                                        <span>{new Date(survey.tanggal_mulai).toLocaleDateString('id-ID')} — {new Date(survey.tanggal_berakhir).toLocaleDateString('id-ID')}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                                        <i className="fas fa-users text-green-400"></i>
                                        <span>Total: <strong className="text-white">{responses.length}</strong> respons</span>
                                    </div>
                                </div>
                            </div>
                            
                            <a 
                                href={`/storage/${survey.file_path}`} 
                                target="_blank" 
                                className="shrink-0 flex items-center justify-center gap-2 bg-white text-navy px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                            >
                                <i className="fas fa-file-pdf text-red-500"></i> Lihat File Survey Asli
                            </a>
                        </div>
                    </div>

                    {/* Responses Table */}
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-200 ease-out bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                        {responses.length === 0 ? (
                            <div className="p-16 text-center">
                                <div className="text-6xl text-gray-200 mb-4"><i className="fas fa-folder-open"></i></div>
                                <p className="text-xl font-semibold text-navy">Belum ada respons</p>
                                <p className="text-gray-500 mt-2">Alumni belum ada yang mensubmit jawaban untuk survey ini.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 border-b border-gray-100">
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">No</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Nama Alumni</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Angkatan</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Tanggal Upload</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {responses.map((r, idx) => (
                                            <tr key={r.upload_id} className="hover:bg-blue/5 transition-colors group">
                                                <td className="px-6 py-4 text-sm font-medium text-gray-400">{idx + 1}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-light to-blue text-white flex items-center justify-center font-bold text-xs shadow-sm">
                                                            {r.alumni_name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <span className="text-sm font-bold text-navy">{r.alumni_name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs font-semibold">{r.alumni_angkatan || '-'}</span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{formatDate(r.tanggal_upload)}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <a 
                                                        href={`/storage/${r.file_path}`} 
                                                        target="_blank" 
                                                        className="inline-flex items-center justify-center gap-2 bg-blue/10 text-blue hover:bg-blue hover:text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all group-hover:shadow-md"
                                                    >
                                                        <i className="fas fa-download"></i> Unduh Jawaban
                                                    </a>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
