import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#6c6cd7] to-[#001f4d] p-4 text-white">
            <div className="flex w-full max-w-[1000px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_0_30px_rgba(0,0,0,0.3)] md:flex-row">
                {/* Left Section */}
                <div className="flex flex-1 flex-col items-center justify-center bg-[#3f3f8c] p-10 text-center text-white">
                    <div className="mb-6">
                        <img src="/images/bg.png" alt="Logo SITAPSTI" className="w-48 max-w-full" />
                    </div>
                    <h1 className="mb-5 text-4xl font-bold tracking-wider">SITAPSTI</h1>
                    <p className="text-lg opacity-90 leading-relaxed">
                        Sistem Informasi Tracer Alumni Pendidikan Sistem dan Teknologi Informasi.
                    </p>
                </div>

                {/* Right Section */}
                <div className="flex flex-1 flex-col justify-center p-10 text-[#7070b7]">
                    {children}
                </div>
            </div>
        </div>
    );
}
