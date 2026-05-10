import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link, router } from '@inertiajs/react';
import { Survey, PageProps } from '@/types';
import { useState, useRef, useEffect } from 'react';

interface SurveysIndexProps extends PageProps {
    surveys: Survey[];
    viewMode: 'dosen' | 'alumni' | 'mahasiswa';
    submittedSurveyIds?: number[];
}

export default function SurveysIndex({ surveys, viewMode, submittedSurveyIds = [], flash }: SurveysIndexProps) {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [uploadingSurveyId, setUploadingSurveyId] = useState<number | null>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);

    // Form for creating survey (dosen)
    const createForm = useForm({
        judul: '',
        deskripsi: '',
        file: null as File | null,
        tanggal_mulai: '',
        tanggal_berakhir: '',
    });

    // Form for submitting survey response (alumni)
    const submitForm = useForm({
        file: null as File | null,
    });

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

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post(route('surveys.store'), {
            onSuccess: () => {
                setShowCreateModal(false);
                createForm.reset();
            },
            forceFormData: true,
        });
    };

    const handleSurveySubmit = (surveyId: number) => {
        if (!submitForm.data.file) return;
        submitForm.post(route('surveys.submit', surveyId), {
            onSuccess: () => {
                setUploadingSurveyId(null);
                submitForm.reset();
            },
            forceFormData: true,
        });
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-navy">Survey Tracer Alumni</h2>}>
            <Head title="Survey" />

            <div className="py-8 font-sans min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">

                    {/* Flash Message */}
                    {flash?.success && (
                        <div className="rounded-2xl bg-green-50 border border-green-200 p-4 flex items-center gap-3 animate-fadeIn">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600"><i className="fas fa-check"></i></div>
                            <p className="text-green-700 font-medium">{flash.success}</p>
                        </div>
                    )}

                    {/* Description Card */}
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out bg-gradient-to-br from-[#dce6f5] to-[#f0f5fc] rounded-3xl p-8 md:p-10 border border-[#cfd8e3] shadow-sm">
                        <div className="flex items-start gap-6">
                            <div className="hidden md:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-blue-sky text-3xl text-white shadow-lg">
                                <i className="fas fa-clipboard-list"></i>
                            </div>
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-navy mb-3">Survey Tracer Alumni PSTI</h1>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Halo Alumni PSTI! Kami sangat mengapresiasi partisipasi Anda dalam
                                    survei tracer alumni ini. Hasil dari survei ini akan membantu
                                    kami dalam mengevaluasi dan meningkatkan kualitas pendidikan, serta
                                    membangun jejaring alumni yang lebih solid dan produktif.
                                </p>
                                
                                <h3 className="text-lg font-bold text-navy mb-2"><i className="fas fa-book-open mr-2 text-blue"></i>Tata Cara Pengisian:</h3>
                                <ol className="list-decimal list-inside text-gray-600 space-y-1 ml-1">
                                    <li>Unduh file PDF survey menggunakan tombol di bawah.</li>
                                    <li>Isi file tersebut dengan lengkap sesuai petunjuk yang tersedia.</li>
                                    <li>Simpan kembali file PDF yang telah Anda isi.</li>
                                    <li>Unggah file PDF dan klik kirim agar jawaban Anda terekam.</li>
                                </ol>
                            </div>
                        </div>
                    </div>

                    {/* Dosen: Create Survey Button */}
                    {viewMode === 'dosen' && (
                        <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-100 ease-out flex justify-end">
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="flex items-center gap-2 bg-gradient-to-r from-blue to-blue-sky text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                            >
                                <i className="fas fa-plus"></i> Buat Survey Baru
                            </button>
                        </div>
                    )}

                    {/* Survey List */}
                    {surveys.length === 0 ? (
                        <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out rounded-3xl border-2 border-dashed border-gray-200 bg-white p-16 text-center">
                            <div className="text-6xl text-gray-200 mb-4"><i className="fas fa-inbox"></i></div>
                            <p className="text-xl font-semibold text-navy">Belum ada survey tersedia</p>
                            <p className="text-gray-500 mt-2">
                                {viewMode === 'dosen' ? 'Klik tombol di atas untuk membuat survey baru.' : 'Silakan cek kembali nanti.'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {surveys.map((survey, idx) => {
                                const isSubmitted = submittedSurveyIds.includes(survey.survey_id);
                                const isUploading = uploadingSurveyId === survey.survey_id;

                                return (
                                    <div
                                        key={survey.survey_id}
                                        className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out group bg-white rounded-3xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden"
                                        style={{ transitionDelay: `${(idx + 1) * 100}ms` }}
                                    >
                                        {/* Top accent bar */}
                                        <div className="h-1.5 bg-gradient-to-r from-blue to-blue-sky"></div>
                                        
                                        <div className="p-8">
                                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <div className="w-10 h-10 rounded-xl bg-blue/10 flex items-center justify-center text-blue">
                                                            <i className="fas fa-file-alt"></i>
                                                        </div>
                                                        <h3 className="text-xl font-bold text-navy group-hover:text-blue transition-colors">{survey.judul}</h3>
                                                    </div>
                                                    
                                                    {survey.deskripsi && (
                                                        <p className="text-gray-500 leading-relaxed mb-4 ml-[52px]">{survey.deskripsi}</p>
                                                    )}

                                                    <div className="flex flex-wrap gap-4 ml-[52px]">
                                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                                            <i className="fas fa-calendar-alt text-blue"></i>
                                                            <span>Mulai: <strong className="text-gray-700">{formatDate(survey.tanggal_mulai)}</strong></span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                                            <i className="fas fa-calendar-check text-red-400"></i>
                                                            <span>Batas: <strong className="text-gray-700">{formatDate(survey.tanggal_berakhir)}</strong></span>
                                                        </div>
                                                        {viewMode === 'dosen' && survey.uploads_count !== undefined && (
                                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                                <i className="fas fa-users text-green-500"></i>
                                                                <span><strong className="text-gray-700">{survey.uploads_count}</strong> respons</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Action Buttons */}
                                                <div className="flex flex-col gap-3 min-w-[180px]">
                                                    {/* Download PDF */}
                                                    <a
                                                        href={`/storage/${survey.file_path}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blue/10 text-blue font-semibold text-sm hover:bg-blue hover:text-white transition-all"
                                                    >
                                                        <i className="fas fa-download"></i> Download PDF
                                                    </a>

                                                    {/* Alumni: Submit / Already Submitted */}
                                                    {viewMode === 'alumni' && (
                                                        isSubmitted ? (
                                                            <div className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-green-50 text-green-600 font-semibold text-sm border border-green-200">
                                                                <i className="fas fa-check-circle"></i> Sudah Disubmit
                                                            </div>
                                                        ) : (
                                                            <button
                                                                onClick={() => setUploadingSurveyId(isUploading ? null : survey.survey_id)}
                                                                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue to-blue-sky text-white font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                                                            >
                                                                <i className="fas fa-upload"></i> Upload Jawaban
                                                            </button>
                                                        )
                                                    )}

                                                    {/* Dosen: View Responses */}
                                                    {viewMode === 'dosen' && (
                                                        <Link
                                                            href={route('surveys.responses', survey.survey_id)}
                                                            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-blue text-blue font-semibold text-sm hover:bg-blue hover:text-white transition-all"
                                                        >
                                                            <i className="fas fa-eye"></i> Lihat Respons
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Upload Form (Alumni) */}
                                            {isUploading && (
                                                <div className="mt-6 pt-6 border-t border-gray-100 animate-fadeIn">
                                                    <div className="bg-gray-50 rounded-2xl p-6">
                                                        <h4 className="font-bold text-navy mb-4"><i className="fas fa-cloud-upload-alt mr-2 text-blue"></i>Unggah File PDF yang Telah Diisi</h4>
                                                        <div className="flex flex-col sm:flex-row gap-4">
                                                            <label className="flex-1 flex items-center justify-center gap-3 px-4 py-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue cursor-pointer transition-colors bg-white">
                                                                <i className="fas fa-file-pdf text-xl text-red-400"></i>
                                                                <span className="text-gray-600 text-sm">
                                                                    {submitForm.data.file ? submitForm.data.file.name : 'Pilih file PDF...'}
                                                                </span>
                                                                <input
                                                                    type="file"
                                                                    accept=".pdf"
                                                                    className="hidden"
                                                                    onChange={e => submitForm.setData('file', e.target.files?.[0] || null)}
                                                                />
                                                            </label>
                                                            <button
                                                                onClick={() => handleSurveySubmit(survey.survey_id)}
                                                                disabled={!submitForm.data.file || submitForm.processing}
                                                                className="px-6 py-3 bg-gradient-to-r from-blue to-blue-sky text-white rounded-xl font-bold shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all flex items-center justify-center gap-2"
                                                            >
                                                                {submitForm.processing ? (
                                                                    <><i className="fas fa-spinner fa-spin"></i> Mengirim...</>
                                                                ) : (
                                                                    <><i className="fas fa-paper-plane"></i> Kirim</>
                                                                )}
                                                            </button>
                                                        </div>
                                                        {submitForm.errors.file && (
                                                            <p className="mt-2 text-sm text-red-500"><i className="fas fa-exclamation-circle mr-1"></i>{submitForm.errors.file}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Create Survey Modal (Dosen) */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm" onClick={() => setShowCreateModal(false)}>
                    <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-fadeInUp" onClick={e => e.stopPropagation()}>
                        <div className="bg-gradient-to-r from-blue to-blue-sky p-6 text-white">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold"><i className="fas fa-plus-circle mr-2"></i>Buat Survey Baru</h2>
                                <button onClick={() => setShowCreateModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors">
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleCreateSubmit} className="p-8 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-navy mb-1.5">Judul Survey <span className="text-red-400">*</span></label>
                                <input
                                    type="text"
                                    value={createForm.data.judul}
                                    onChange={e => createForm.setData('judul', e.target.value)}
                                    className="w-full rounded-xl border-gray-200 focus:border-blue focus:ring-blue py-3"
                                    placeholder="Contoh: Tracer Study Alumni 2024"
                                    required
                                />
                                {createForm.errors.judul && <p className="text-sm text-red-500 mt-1">{createForm.errors.judul}</p>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-semibold text-navy mb-1.5">Deskripsi</label>
                                <textarea
                                    value={createForm.data.deskripsi}
                                    onChange={e => createForm.setData('deskripsi', e.target.value)}
                                    className="w-full rounded-xl border-gray-200 focus:border-blue focus:ring-blue py-3"
                                    rows={3}
                                    placeholder="Deskripsi singkat survey..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-navy mb-1.5">File PDF Survey <span className="text-red-400">*</span></label>
                                <label className="flex items-center justify-center gap-3 px-4 py-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue cursor-pointer transition-colors bg-gray-50">
                                    <i className="fas fa-file-pdf text-xl text-red-400"></i>
                                    <span className="text-gray-600 text-sm">
                                        {createForm.data.file ? (createForm.data.file as File).name : 'Pilih file PDF...'}
                                    </span>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        className="hidden"
                                        onChange={e => createForm.setData('file', e.target.files?.[0] || null)}
                                        required
                                    />
                                </label>
                                {createForm.errors.file && <p className="text-sm text-red-500 mt-1">{createForm.errors.file}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-navy mb-1.5">Tanggal Mulai <span className="text-red-400">*</span></label>
                                    <input
                                        type="date"
                                        value={createForm.data.tanggal_mulai}
                                        onChange={e => createForm.setData('tanggal_mulai', e.target.value)}
                                        className="w-full rounded-xl border-gray-200 focus:border-blue focus:ring-blue py-3"
                                        required
                                    />
                                    {createForm.errors.tanggal_mulai && <p className="text-sm text-red-500 mt-1">{createForm.errors.tanggal_mulai}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-navy mb-1.5">Tanggal Berakhir <span className="text-red-400">*</span></label>
                                    <input
                                        type="date"
                                        value={createForm.data.tanggal_berakhir}
                                        onChange={e => createForm.setData('tanggal_berakhir', e.target.value)}
                                        className="w-full rounded-xl border-gray-200 focus:border-blue focus:ring-blue py-3"
                                        required
                                    />
                                    {createForm.errors.tanggal_berakhir && <p className="text-sm text-red-500 mt-1">{createForm.errors.tanggal_berakhir}</p>}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={createForm.processing}
                                className="w-full py-3.5 bg-gradient-to-r from-blue to-blue-sky text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {createForm.processing ? (
                                    <><i className="fas fa-spinner fa-spin"></i> Menyimpan...</>
                                ) : (
                                    <><i className="fas fa-save"></i> Simpan Survey</>
                                )}
                            </button>
                        </form>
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
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.4s ease-out forwards;
                }
            `}</style>
        </AuthenticatedLayout>
    );
}
