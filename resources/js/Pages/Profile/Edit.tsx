import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { useEffect, useRef } from 'react';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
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

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-navy">Pengaturan Profil</h2>}>
            <Head title="Profil Pengguna" />

            <div className="py-8 font-sans min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Header Banner */}
                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ease-out bg-gradient-to-br from-navy to-blue rounded-[24px] p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                        <div className="absolute -right-[10%] -top-[20%] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_70%)]"></div>
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md text-2xl border-2 border-white/30">
                                <i className="fas fa-user-cog"></i>
                            </div>
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold mb-1">Pengaturan Akun</h3>
                                <p className="text-blue-200 opacity-90 max-w-2xl">Perbarui informasi dasar profil, kelola keamanan kata sandi, atau hapus akun Anda secara permanen.</p>
                            </div>
                        </div>
                    </div>

                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-100 ease-out bg-white p-8 shadow-sm rounded-3xl border border-gray-100 hover:shadow-md transition-shadow">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-2xl"
                        />
                    </div>

                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-200 ease-out bg-white p-8 shadow-sm rounded-3xl border border-gray-100 hover:shadow-md transition-shadow">
                        <UpdatePasswordForm className="max-w-2xl" />
                    </div>

                    <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-1000 delay-300 ease-out bg-white p-8 shadow-sm rounded-3xl border border-red-100 hover:shadow-md transition-shadow">
                        <DeleteUserForm className="max-w-2xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
