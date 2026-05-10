import InputError from '@/Components/InputError';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}: {
    mustVerifyEmail: boolean;
    status?: string;
    className?: string;
}) {
    const user = usePage().props.auth.user!;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name || user.nama_lengkap || '',
            email: user.email,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    const inputClass = "w-full rounded-xl border-gray-200 focus:border-blue focus:ring-blue py-3 px-4 text-sm bg-gray-50 transition-colors";

    return (
        <section className={className}>
            <header>
                <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                    <i className="fas fa-id-card text-blue"></i> Informasi Profil
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Perbarui nama lengkap dan alamat email akun Anda.
                </p>
            </header>

            <form onSubmit={submit} className="mt-8 space-y-6">
                <div>
                    <label htmlFor="name" className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                        Nama Lengkap
                    </label>
                    <input
                        id="name"
                        className={inputClass}
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoComplete="name"
                    />
                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div>
                    <label htmlFor="email" className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                        Alamat Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        className={inputClass}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />
                    <InputError className="mt-2" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="bg-orange-50 border border-orange-200 text-orange-800 rounded-xl p-4 text-sm">
                        <p className="flex items-center gap-2">
                            <i className="fas fa-exclamation-triangle"></i> Email Anda belum diverifikasi.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="font-bold underline hover:text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ml-1"
                            >
                                Klik di sini untuk mengirim ulang email verifikasi.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 font-bold text-green-600">
                                <i className="fas fa-check-circle"></i> Link verifikasi baru telah dikirim ke email Anda.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-2">
                    <button 
                        type="submit" 
                        disabled={processing}
                        className="bg-blue hover:bg-navy text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center gap-2"
                    >
                        {processing ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-save"></i>}
                        Simpan Perubahan
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out duration-300"
                        enterFrom="opacity-0 -translate-x-2"
                        enterTo="opacity-100 translate-x-0"
                        leave="transition ease-in-out duration-300"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm font-bold text-green-500 flex items-center gap-1">
                            <i className="fas fa-check"></i> Tersimpan.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
