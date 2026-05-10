import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        nama_lengkap: '',
        nim_nip: '',
        email: '',
        nomor_telepon: '',
        role: 'mahasiswa' as 'mahasiswa' | 'alumni' | 'dosen',
        angkatan: '',
        tahun_lulus: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Daftar" />

            <h2 className="mb-2 text-3xl font-bold text-navy-dark">Daftar Akun</h2>
            <p className="mb-6 text-brand-gray-dark">
                Sudah punya akun?{' '}
                <Link href={route('login')} className="text-[#3f3f8c] font-semibold hover:underline">
                    Masuk di sini
                </Link>
            </p>

            <form onSubmit={submit} className="flex flex-col overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                <style>{`
                    .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                    .custom-scrollbar::-webkit-scrollbar-thumb { background: #c6d4eb; border-radius: 10px; }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #9e9ed8; }
                `}</style>

                <div className="mt-4">
                    <InputLabel htmlFor="nama_lengkap" value="Nama Lengkap" className="font-bold text-[#7070b7]" />
                    <TextInput
                        id="nama_lengkap"
                        name="nama_lengkap"
                        value={data.nama_lengkap}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('nama_lengkap', e.target.value)}
                        required
                    />
                    <InputError message={errors.nama_lengkap} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="nim_nip" value="NIM / NIP" className="font-bold text-[#7070b7]" />
                    <TextInput
                        id="nim_nip"
                        type="number"
                        name="nim_nip"
                        value={data.nim_nip}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        onChange={(e) => setData('nim_nip', e.target.value)}
                        required
                    />
                    <InputError message={errors.nim_nip} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" className="font-bold text-[#7070b7]" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="nomor_telepon" value="Nomor Telepon" className="font-bold text-[#7070b7]" />
                    <TextInput
                        id="nomor_telepon"
                        name="nomor_telepon"
                        value={data.nomor_telepon}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        onChange={(e) => setData('nomor_telepon', e.target.value)}
                        required
                    />
                    <InputError message={errors.nomor_telepon} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="role" value="Peran" className="font-bold text-[#7070b7]" />
                    <select
                        id="role"
                        name="role"
                        value={data.role}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        onChange={(e) => setData('role', e.target.value as typeof data.role)}
                        required
                    >
                        <option value="mahasiswa">Mahasiswa</option>
                        <option value="alumni">Alumni</option>
                        <option value="dosen">Dosen</option>
                    </select>
                    <InputError message={errors.role} className="mt-2" />
                </div>

                {data.role === 'alumni' && (
                    <>
                        <div className="mt-4">
                            <InputLabel htmlFor="angkatan" value="Angkatan" className="font-bold text-[#7070b7]" />
                            <TextInput
                                id="angkatan"
                                type="number"
                                name="angkatan"
                                value={data.angkatan}
                                className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                                placeholder="contoh: 2020"
                                onChange={(e) => setData('angkatan', e.target.value)}
                                required
                            />
                            <InputError message={errors.angkatan} className="mt-2" />
                        </div>

                        <div className="mt-4">
                            <InputLabel htmlFor="tahun_lulus" value="Tahun Lulus" className="font-bold text-[#7070b7]" />
                            <TextInput
                                id="tahun_lulus"
                                type="number"
                                name="tahun_lulus"
                                value={data.tahun_lulus}
                                className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                                placeholder="contoh: 2024"
                                onChange={(e) => setData('tahun_lulus', e.target.value)}
                                required
                            />
                            <InputError message={errors.tahun_lulus} className="mt-2" />
                        </div>
                    </>
                )}

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" className="font-bold text-[#7070b7]" />
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password_confirmation" value="Konfirmasi Password" className="font-bold text-[#7070b7]" />
                    <TextInput
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <button 
                    type="submit" 
                    disabled={processing}
                    className="mt-6 w-full rounded-lg bg-[#9e9ed8] p-3 text-base font-semibold text-white transition hover:bg-[#8686c5] disabled:opacity-75"
                >
                    {processing ? 'Memproses...' : 'Daftar'}
                </button>
            </form>
        </GuestLayout>
    );
}
