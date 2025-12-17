'use client';

import { useAdminStore } from '@/src/stores/adminStore';
import { useToastStore } from '@/src/stores/toastStore';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ApiError } from '@/src/lib/api-client';
import Link from 'next/link';
import { User, Lock, Loader2, ArrowLeft, ShieldCheck, LayoutDashboard } from 'lucide-react';

const AdminLoginPage = () => {
    const router = useRouter();
    const { login, isLoading, isAuthenticated } = useAdminStore();
    const { success, error: showErrorToast } = useToastStore();

    const [nama_user, setNamaUser] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            router.push('/admin');
        }
    }, [isAuthenticated, router]);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError('');

        // Validate inputs
        if (!nama_user || !password) {
            setError('Nama user dan password wajib diisi');
            showErrorToast('Nama user dan password wajib diisi');
            return;
        }

        try {
            // Use the login method from adminStore
            await login({ nama_user, password });

            // Show success message
            success('Login admin berhasil!');

            // Redirect to admin dashboard
            router.push('/admin');
        } catch (err) {
            // Handle errors
            let errorMessage = 'Terjadi kesalahan saat login';

            if (err instanceof ApiError) {
                errorMessage = err.message;
            } else if (err instanceof Error) {
                errorMessage = err.message;
            }

            setError(errorMessage);
            showErrorToast(errorMessage);
            console.error('Admin login error:', err);
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            {/* Left Side - Branding & Visuals */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 text-white overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/90 to-purple-700/90 z-10" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-50 grayscale mix-blend-multiply" />

                <div className="relative z-20 flex flex-col justify-between w-full p-12 lg:p-16">
                    <div>
                        <div className="flex items-center space-x-3 text-indigo-200 mb-8">
                            <ShieldCheck className="w-8 h-8" />
                            <span className="text-lg font-semibold tracking-wide uppercase">Secure Admin Portal</span>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                            Sistem Informasi <br />
                            <span className="text-indigo-300">Desa Digital</span>
                        </h1>
                        <p className="text-lg text-slate-300 max-w-md leading-relaxed">
                            Kelola data kependudukan, layanan surat, dan informasi desa dalam satu platform terintegrasi yang modern dan aman.
                        </p>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-slate-400">
                        <span>&copy; {new Date().getFullYear()} Pemerintah Desa. All rights reserved.</span>
                    </div>
                </div>

                {/* Decorative Circles */}
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
                <div className="w-full max-w-md space-y-8">
                    {/* Mobile Header */}
                    <div className="lg:hidden text-center mb-8">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl mb-4">
                            <LayoutDashboard className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Admin Portal</h2>
                        <p className="text-slate-600 mt-2">Sistem Informasi Desa</p>
                    </div>

                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Selamat Datang</h2>
                        <p className="mt-2 text-slate-600">
                            Silakan masuk untuk mengakses dashboard admin.
                        </p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                        <div className="p-4 rounded-lg bg-red-50 border border-red-100 flex items-start space-x-3 animate-in fade-in slide-in-from-top-2">
                            <div className="flex-shrink-0 text-red-500 mt-0.5">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div className="flex-1 text-sm text-red-700 font-medium">
                                {error}
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-5">
                            <div>
                                <label htmlFor="nama_user" className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Username
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                        <User className="h-5 w-5" />
                                    </div>
                                    <input
                                        id="nama_user"
                                        type="text"
                                        required
                                        disabled={isLoading}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50 focus:bg-white"
                                        placeholder="Masukkan username anda"
                                        value={nama_user}
                                        onChange={(e) => setNamaUser(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Password
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                        <Lock className="h-5 w-5" />
                                    </div>
                                    <input
                                        id="password"
                                        type="password"
                                        required
                                        disabled={isLoading}
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50 focus:bg-white"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform active:scale-[0.98]"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                                    Memproses...
                                </>
                            ) : (
                                'Masuk Dashboard'
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <Link
                            href="/"
                            className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Kembali ke Halaman Utama
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;
