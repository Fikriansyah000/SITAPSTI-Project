import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <h2 className="mb-2 text-3xl font-bold text-navy-dark">Masuk / Login</h2>
            <p className="mb-6 text-brand-gray-dark">
                Belum punya akun?{' '}
                <Link href={route('register')} className="text-[#3f3f8c] font-semibold hover:underline">
                    Daftar di sini
                </Link>
            </p>

            <form onSubmit={submit} className="flex flex-col">
                <div className="mt-4">
                    <InputLabel htmlFor="email" value="Email" className="font-bold text-[#7070b7]" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" className="font-bold text-[#7070b7]" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full rounded-lg border-2 border-navy p-3 text-base text-navy"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData(
                                    'remember',
                                    (e.target.checked || false) as false,
                                )
                            }
                        />
                        <span className="ms-2 text-sm text-brand-gray-dark">
                            Remember me
                        </span>
                    </label>
                </div>

                <button 
                    type="submit" 
                    disabled={processing}
                    className="mt-6 w-full rounded-lg bg-[#9e9ed8] p-3 text-base font-semibold text-white transition hover:bg-[#8686c5] disabled:opacity-75"
                >
                    Masuk
                </button>

                {canResetPassword && (
                    <div className="mt-4 text-center">
                        <Link
                            href={route('password.request')}
                            className="text-sm text-[#7070b7] hover:underline"
                        >
                            Lupa password?
                        </Link>
                    </div>
                )}
            </form>
        </GuestLayout>
    );
}
