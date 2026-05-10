import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { CareerJob, CareerStudy, CareerTraining, CareerInternship, PageProps } from '@/types';
import { useState, useEffect, useRef } from 'react';

interface CareersProps extends PageProps {
    careers: {
        jobs: CareerJob[];
        studies: CareerStudy[];
        trainings: CareerTraining[];
        internships: CareerInternship[];
    };
    alumni_id: number;
}

type TabType = 'jobs' | 'studies' | 'trainings' | 'internships';

const tabs: { key: TabType; label: string; icon: string; color: string }[] = [
    { key: 'jobs', label: 'Pekerjaan', icon: 'fas fa-briefcase', color: 'from-blue to-blue-sky' },
    { key: 'studies', label: 'Studi Lanjut', icon: 'fas fa-graduation-cap', color: 'from-blue-sky to-green-400' },
    { key: 'trainings', label: 'Pelatihan', icon: 'fas fa-certificate', color: 'from-orange-400 to-red-500' },
    { key: 'internships', label: 'Magang', icon: 'fas fa-building', color: 'from-purple-500 to-pink-500' },
];

export default function CareersIndex({ careers }: CareersProps) {
    const { flash } = usePage<PageProps>().props;
    const [activeTab, setActiveTab] = useState<TabType>('jobs');
    const [showModal, setShowModal] = useState(false);
    const observerRef = useRef<IntersectionObserver | null>(null);

    // Job form
    const jobForm = useForm({ nama_perusahaan: '', posisi: '', tahun_rekrutmen: '', tahun_keluar: '', deskripsi: '', link_path: '' });
    const studyForm = useForm({ nama_institusi: '', program_studi: '', jenjang: '', tahun_masuk: '', tahun_keluar: '', deskripsi: '', link_detail: '' });
    const trainingForm = useForm({ nama_penyelenggara: '', tahun: '', deskripsi: '', link_detail: '' });
    const internshipForm = useForm({ nama_kegiatan: '', penyelenggara: '', tahun: '', deskripsi: '', link_detail: '' });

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
    }, [activeTab, careers]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const resetForm = () => {
            setShowModal(false);
            if (activeTab === 'jobs') jobForm.reset();
            if (activeTab === 'studies') studyForm.reset();
            if (activeTab === 'trainings') trainingForm.reset();
            if (activeTab === 'internships') internshipForm.reset();
        };
        if (activeTab === 'jobs') jobForm.post(route('careers.jobs.store'), { onSuccess: resetForm });
        if (activeTab === 'studies') studyForm.post(route('careers.studies.store'), { onSuccess: resetForm });
        if (activeTab === 'trainings') trainingForm.post(route('careers.trainings.store'), { onSuccess: resetForm });
        if (activeTab === 'internships') internshipForm.post(route('careers.internships.store'), { onSuccess: resetForm });
    };

    const handleDelete = (type: TabType, id: number) => {
        if (!confirm('Yakin ingin menghapus data ini?')) return;
        const routeMap = { jobs: 'careers.jobs.destroy', studies: 'careers.studies.destroy', trainings: 'careers.trainings.destroy', internships: 'careers.internships.destroy' };
        jobForm.delete(route(routeMap[type], id));
    };

    const activeTabConfig = tabs.find(t => t.key === activeTab)!;

    const renderFormFields = () => {
        const inputClass = "w-full rounded-xl border-gray-200 focus:border-blue focus:ring-blue py-3 px-4 text-sm bg-gray-50";
        switch (activeTab) {
            case 'jobs':
                return (
                    <>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Nama Perusahaan <span className="text-red-500">*</span></label>
                            <input placeholder="PT. Cipta Karya" value={jobForm.data.nama_perusahaan} onChange={e => jobForm.setData('nama_perusahaan', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Posisi / Jabatan <span className="text-red-500">*</span></label>
                            <input placeholder="Software Engineer" value={jobForm.data.posisi} onChange={e => jobForm.setData('posisi', e.target.value)} className={inputClass} required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Tahun Masuk <span className="text-red-500">*</span></label>
                                <input type="number" placeholder="2022" value={jobForm.data.tahun_rekrutmen} onChange={e => jobForm.setData('tahun_rekrutmen', e.target.value)} className={inputClass} required />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Tahun Keluar</label>
                                <input type="number" placeholder="Kosongkan jika masih bekerja" value={jobForm.data.tahun_keluar} onChange={e => jobForm.setData('tahun_keluar', e.target.value)} className={inputClass} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Deskripsi Pekerjaan</label>
                            <textarea placeholder="Menjelaskan secara singkat tanggung jawab utama..." value={jobForm.data.deskripsi} onChange={e => jobForm.setData('deskripsi', e.target.value)} className={inputClass} rows={3} />
                        </div>
                    </>
                );
            case 'studies':
                return (
                    <>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Nama Institusi <span className="text-red-500">*</span></label>
                            <input placeholder="Universitas XYZ" value={studyForm.data.nama_institusi} onChange={e => studyForm.setData('nama_institusi', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Program Studi <span className="text-red-500">*</span></label>
                            <input placeholder="Ilmu Komputer" value={studyForm.data.program_studi} onChange={e => studyForm.setData('program_studi', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Jenjang <span className="text-red-500">*</span></label>
                            <select value={studyForm.data.jenjang} onChange={e => studyForm.setData('jenjang', e.target.value)} className={inputClass} required>
                                <option value="">Pilih Jenjang</option>
                                <option value="S1">S1</option>
                                <option value="S2">S2</option>
                                <option value="S3">S3</option>
                                <option value="Profesi">Profesi</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Tahun Masuk <span className="text-red-500">*</span></label>
                                <input type="number" placeholder="2022" value={studyForm.data.tahun_masuk} onChange={e => studyForm.setData('tahun_masuk', e.target.value)} className={inputClass} required />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Tahun Lulus</label>
                                <input type="number" placeholder="Kosongkan jika belum" value={studyForm.data.tahun_keluar} onChange={e => studyForm.setData('tahun_keluar', e.target.value)} className={inputClass} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Judul Tesis/Disertasi</label>
                            <textarea placeholder="Opsional..." value={studyForm.data.deskripsi} onChange={e => studyForm.setData('deskripsi', e.target.value)} className={inputClass} rows={2} />
                        </div>
                    </>
                );
            case 'trainings':
                return (
                    <>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Nama / Topik Pelatihan <span className="text-red-500">*</span></label>
                            <input placeholder="Sertifikasi AWS Cloud" value={trainingForm.data.nama_penyelenggara} onChange={e => trainingForm.setData('nama_penyelenggara', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Tahun Pelaksanaan <span className="text-red-500">*</span></label>
                            <input type="number" placeholder="2023" value={trainingForm.data.tahun} onChange={e => trainingForm.setData('tahun', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Detail Pelatihan</label>
                            <textarea placeholder="Penyelenggara, nomor sertifikat, dll..." value={trainingForm.data.deskripsi} onChange={e => trainingForm.setData('deskripsi', e.target.value)} className={inputClass} rows={3} />
                        </div>
                    </>
                );
            case 'internships':
                return (
                    <>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Posisi Magang <span className="text-red-500">*</span></label>
                            <input placeholder="Frontend Developer Intern" value={internshipForm.data.nama_kegiatan} onChange={e => internshipForm.setData('nama_kegiatan', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Perusahaan / Instansi <span className="text-red-500">*</span></label>
                            <input placeholder="PT. Teknologi Bangsa" value={internshipForm.data.penyelenggara} onChange={e => internshipForm.setData('penyelenggara', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Tahun <span className="text-red-500">*</span></label>
                            <input type="number" placeholder="2021" value={internshipForm.data.tahun} onChange={e => internshipForm.setData('tahun', e.target.value)} className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1">Deskripsi Kegiatan</label>
                            <textarea placeholder="Proyek yang dikerjakan..." value={internshipForm.data.deskripsi} onChange={e => internshipForm.setData('deskripsi', e.target.value)} className={inputClass} rows={3} />
                        </div>
                    </>
                );
        }
    };

    const isProcessing = jobForm.processing || studyForm.processing || trainingForm.processing || internshipForm.processing;

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-navy">Kelola Karier & Riwayat</h2>}>
            <Head title="Kelola Karier" />

            <div className="py-8 font-sans min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Header Banner */}
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out bg-gradient-to-br from-navy to-blue rounded-[24px] p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                        <div className="absolute -right-[10%] -top-[20%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_70%)]"></div>
                        <div className="relative z-10">
                            <h3 className="text-2xl md:text-3xl font-bold mb-2">Riwayat Perjalanan Anda</h3>
                            <p className="text-blue-200 opacity-90 max-w-2xl">Perbarui riwayat pekerjaan, studi lanjut, pelatihan, dan magang Anda untuk menjaga profil tetap relevan dan membantu tracer study fakultas.</p>
                        </div>
                    </div>

                    {flash.success && (
                        <div className="animate-fadeIn rounded-xl border border-green-200 bg-green-50 p-4 text-green-700 flex items-center gap-3">
                            <i className="fas fa-check-circle text-lg"></i> {flash.success}
                        </div>
                    )}

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar Tabs */}
                        <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-100 ease-out w-full lg:w-64 shrink-0 space-y-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 font-bold ${
                                        activeTab === tab.key
                                            ? `bg-gradient-to-r ${tab.color} text-white shadow-lg translate-x-2`
                                            : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-navy border border-gray-100'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <i className={`${tab.icon} text-lg`}></i> {tab.label}
                                    </div>
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-white/20' : 'bg-gray-100'}`}>
                                        {careers[tab.key].length}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Content Area */}
                        <div className="flex-1">
                            <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-200 ease-out flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-navy">{activeTabConfig.label}</h3>
                                    <p className="text-gray-500 text-sm">Daftar riwayat {activeTabConfig.label.toLowerCase()} Anda</p>
                                </div>
                                <button
                                    onClick={() => setShowModal(true)}
                                    className={`flex items-center gap-2 rounded-full bg-gradient-to-r ${activeTabConfig.color} px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5`}
                                >
                                    <i className="fas fa-plus"></i> Tambah Baru
                                </button>
                            </div>

                            {/* Data List */}
                            <div className="space-y-4">
                                {careers[activeTab].length === 0 ? (
                                    <div className="rounded-3xl border-2 border-dashed border-gray-200 bg-white p-12 text-center animate-fadeIn">
                                        <div className="text-6xl text-gray-200 mb-4"><i className={activeTabConfig.icon}></i></div>
                                        <p className="text-lg font-bold text-navy mb-1">Belum ada data</p>
                                        <p className="text-gray-500 text-sm">Klik tombol "Tambah Baru" untuk memasukkan riwayat pertama Anda.</p>
                                    </div>
                                ) : (
                                    activeTab === 'jobs' && careers.jobs.map((job, idx) => (
                                        <div key={job.job_id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all hover:shadow-md animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue to-blue-sky opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h4 className="text-lg font-bold text-navy">{job.posisi}</h4>
                                                    <p className="text-blue font-semibold text-sm mb-2">{job.nama_perusahaan}</p>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 inline-flex px-3 py-1 rounded-md mb-3">
                                                        <i className="fas fa-calendar-alt text-gray-400"></i> {job.tahun_rekrutmen} — {job.tahun_keluar ? job.tahun_keluar : 'Sekarang'}
                                                    </div>
                                                    {job.deskripsi && <p className="text-sm text-gray-600 leading-relaxed bg-white">{job.deskripsi}</p>}
                                                </div>
                                                <button onClick={() => handleDelete('jobs', job.job_id)} className="shrink-0 w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors" title="Hapus">
                                                    <i className="fas fa-trash-alt text-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                    || activeTab === 'studies' && careers.studies.map((s, idx) => (
                                        <div key={s.study_id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all hover:shadow-md animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-sky to-green-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">{s.jenjang}</span>
                                                        <h4 className="text-lg font-bold text-navy">{s.program_studi}</h4>
                                                    </div>
                                                    <p className="text-gray-600 font-semibold text-sm mb-2">{s.nama_institusi}</p>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 inline-flex px-3 py-1 rounded-md mb-3">
                                                        <i className="fas fa-calendar-alt text-gray-400"></i> {s.tahun_masuk} — {s.tahun_keluar ? s.tahun_keluar : 'Sekarang'}
                                                    </div>
                                                    {s.deskripsi && <p className="text-sm text-gray-600 leading-relaxed">{s.deskripsi}</p>}
                                                </div>
                                                <button onClick={() => handleDelete('studies', s.study_id)} className="shrink-0 w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors">
                                                    <i className="fas fa-trash-alt text-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                    || activeTab === 'trainings' && careers.trainings.map((t, idx) => (
                                        <div key={t.training_id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all hover:shadow-md animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-orange-400 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h4 className="text-lg font-bold text-navy mb-1">{t.nama_penyelenggara}</h4>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 inline-flex px-3 py-1 rounded-md mb-3">
                                                        <i className="fas fa-calendar-check text-gray-400"></i> Pelaksanaan Tahun {t.tahun}
                                                    </div>
                                                    {t.deskripsi && <p className="text-sm text-gray-600 leading-relaxed">{t.deskripsi}</p>}
                                                </div>
                                                <button onClick={() => handleDelete('trainings', t.training_id)} className="shrink-0 w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors">
                                                    <i className="fas fa-trash-alt text-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                    || activeTab === 'internships' && careers.internships.map((i, idx) => (
                                        <div key={i.internship_id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all hover:shadow-md animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms` }}>
                                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h4 className="text-lg font-bold text-navy">{i.nama_kegiatan}</h4>
                                                    <p className="text-purple-600 font-semibold text-sm mb-2">{i.penyelenggara}</p>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 inline-flex px-3 py-1 rounded-md mb-3">
                                                        <i className="fas fa-calendar-alt text-gray-400"></i> Tahun {i.tahun}
                                                    </div>
                                                    {i.deskripsi && <p className="text-sm text-gray-600 leading-relaxed">{i.deskripsi}</p>}
                                                </div>
                                                <button onClick={() => handleDelete('internships', i.internship_id)} className="shrink-0 w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors">
                                                    <i className="fas fa-trash-alt text-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Popup Form */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-fadeInUp" onClick={e => e.stopPropagation()}>
                        <div className={`bg-gradient-to-r ${activeTabConfig.color} p-6 text-white`}>
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                                        <i className={activeTabConfig.icon}></i>
                                    </div>
                                    Tambah {activeTabConfig.label}
                                </h2>
                                <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors">
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-5">
                            {renderFormFields()}
                            <div className="pt-4 border-t border-gray-100 flex gap-3">
                                <button 
                                    type="button" 
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                                >
                                    Batal
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isProcessing}
                                    className={`flex-[2] py-3 bg-gradient-to-r ${activeTabConfig.color} text-white rounded-xl font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2`}
                                >
                                    {isProcessing ? (
                                        <><i className="fas fa-spinner fa-spin"></i> Menyimpan...</>
                                    ) : (
                                        <><i className="fas fa-save"></i> Simpan Data</>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    opacity: 0;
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
