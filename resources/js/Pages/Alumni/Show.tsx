import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { CareerJob, CareerStudy, CareerTraining, CareerInternship, PageProps } from '@/types';

interface AlumniShowProps extends PageProps {
    alumni: {
        user: {
            nama_lengkap: string;
            email: string;
            angkatan?: number;
            nomor_telepon?: string;
            link_linkedin?: string;
            link_instagram?: string;
        };
        details: {
            alumni_id: number;
            tahun_lulus?: number;
            Career_now?: string;
            detail_career?: string;
        };
        careers: {
            jobs: CareerJob[];
            studies: CareerStudy[];
            trainings: CareerTraining[];
            internships: CareerInternship[];
        };
    };
}

export default function AlumniShow({ alumni }: AlumniShowProps) {
    const { user, details, careers } = alumni;

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">Detail Alumni</h2>}>
            <Head title={`Alumni - ${user.nama_lengkap}`} />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {/* Profile Header */}
                    <div className="mb-8 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 p-8 text-white shadow-xl">
                        <div className="flex items-center gap-6">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold backdrop-blur-sm">
                                {user.nama_lengkap.charAt(0)}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">{user.nama_lengkap}</h2>
                                <p className="text-indigo-100">Angkatan {user.angkatan || '-'} • Lulus {details.tahun_lulus || '-'}</p>
                                <p className="mt-1 text-sm text-indigo-200">{details.Career_now || 'Belum tersedia'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                        <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Informasi Kontak</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div><span className="text-sm text-gray-500">Email:</span> <span className="text-gray-900 dark:text-white">{user.email}</span></div>
                            <div><span className="text-sm text-gray-500">Telepon:</span> <span className="text-gray-900 dark:text-white">{user.nomor_telepon || '-'}</span></div>
                            <div><span className="text-sm text-gray-500">LinkedIn:</span> <span className="text-gray-900 dark:text-white">{user.link_linkedin && user.link_linkedin !== '-' ? <a href={user.link_linkedin} className="text-indigo-600 hover:underline" target="_blank">Lihat</a> : '-'}</span></div>
                            <div><span className="text-sm text-gray-500">Instagram:</span> <span className="text-gray-900 dark:text-white">{user.link_instagram && user.link_instagram !== '-' ? user.link_instagram : '-'}</span></div>
                        </div>
                    </div>

                    {/* Career Sections */}
                    {careers.jobs.length > 0 && (
                        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">💼 Pekerjaan ({careers.jobs.length})</h3>
                            <div className="space-y-3">
                                {careers.jobs.map((job) => (
                                    <div key={job.job_id} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                                        <p className="font-semibold text-gray-900 dark:text-white">{job.posisi}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{job.nama_perusahaan} • {job.tahun_rekrutmen}{job.tahun_keluar ? ` - ${job.tahun_keluar}` : ' - Sekarang'}</p>
                                        {job.deskripsi && <p className="mt-1 text-sm text-gray-500">{job.deskripsi}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {careers.studies.length > 0 && (
                        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">🎓 Studi Lanjut ({careers.studies.length})</h3>
                            <div className="space-y-3">
                                {careers.studies.map((study) => (
                                    <div key={study.study_id} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                                        <p className="font-semibold text-gray-900 dark:text-white">{study.program_studi} ({study.jenjang})</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{study.nama_institusi} • {study.tahun_masuk}{study.tahun_keluar ? ` - ${study.tahun_keluar}` : ' - Sekarang'}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {careers.trainings.length > 0 && (
                        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">📚 Pelatihan ({careers.trainings.length})</h3>
                            <div className="space-y-3">
                                {careers.trainings.map((t) => (
                                    <div key={t.training_id} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                                        <p className="font-semibold text-gray-900 dark:text-white">{t.nama_penyelenggara}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Tahun {t.tahun}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {careers.internships.length > 0 && (
                        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">🏢 Magang ({careers.internships.length})</h3>
                            <div className="space-y-3">
                                {careers.internships.map((i) => (
                                    <div key={i.internship_id} className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                                        <p className="font-semibold text-gray-900 dark:text-white">{i.nama_kegiatan}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{i.penyelenggara} • Tahun {i.tahun}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
