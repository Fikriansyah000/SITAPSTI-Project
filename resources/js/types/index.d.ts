export interface User {
    user_id: number;
    nama_lengkap: string;
    name: string;
    email: string;
    role: 'mahasiswa' | 'alumni' | 'dosen' | 'admin';
    angkatan?: number;
    foto_profil?: string;
    alumni_id?: number;
    email_verified_at?: string;
}

export interface Alumni {
    alumni_id: number;
    user_id: number;
    tahun_lulus?: number;
    Career_now?: string;
    detail_career?: string;
}

export interface AlumniProfile {
    user_id: number;
    nama_lengkap: string;
    email: string;
    angkatan?: number;
    nomor_telepon?: string;
    foto_profil?: string;
    link_linkedin?: string;
    Career_now: string;
    alumni_id?: number;
}

export interface CareerJob {
    job_id: number;
    alumni_id: number;
    nama_perusahaan: string;
    posisi: string;
    tahun_rekrutmen: number;
    tahun_keluar?: number;
    deskripsi?: string;
    link_path?: string;
}

export interface CareerStudy {
    study_id: number;
    alumni_id: number;
    nama_institusi: string;
    program_studi: string;
    jenjang: string;
    tahun_masuk: number;
    tahun_keluar?: number;
    deskripsi?: string;
    link_detail?: string;
}

export interface CareerTraining {
    training_id: number;
    alumni_id: number;
    nama_penyelenggara: string;
    tahun: number;
    deskripsi?: string;
    link_detail?: string;
}

export interface CareerInternship {
    internship_id: number;
    alumni_id: number;
    nama_kegiatan: string;
    penyelenggara: string;
    tahun: number;
    deskripsi?: string;
    link_detail?: string;
}

export interface Survey {
    survey_id: number;
    judul: string;
    deskripsi?: string;
    file_path: string;
    dibuat_oleh: number;
    tanggal_mulai: string;
    tanggal_berakhir: string;
    uploads_count?: number;
}

export interface SurveyResponse {
    upload_id: number;
    alumni_name: string;
    alumni_angkatan?: number;
    file_path: string;
    tanggal_upload: string;
}

export interface DashboardStats {
    total_alumni: number;
    total_users: number;
    percent_working: number;
    percent_studying: number;
    percent_entrepreneur: number;
    active_surveys: number;
    total_jobs: number;
}

export interface StatisticsData {
    total_alumni: number;
    total_jobs: number;
    total_studies: number;
    career_distribution: Array<{ Career_now: string; count: number }>;
    jobs_by_year: Array<{ year: number; count: number }>;
    studies_by_jenjang: Array<{ jenjang: string; count: number }>;
    alumni_by_angkatan: Array<{ angkatan: number; count: number }>;
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

export interface Flash {
    success?: string;
    error?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User | null;
    };
    flash: Flash;
};
