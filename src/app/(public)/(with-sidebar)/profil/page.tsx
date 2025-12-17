'use client';

import {
    Target,
    Users,
    Map,
    Building2,
    CheckCircle2,
    ArrowRight
} from 'lucide-react';

export default function ProfilPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
                    <div className="tracking-wider text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                            Mengenal Lebih Dekat <br />
                            <span className="text-indigo-600">Desa Digital</span>
                        </h1>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Gambaran umum tentang visi, misi, demografi, dan potensi yang dimiliki
                            oleh Desa Digital sebagai desa yang maju dan mandiri.
                        </p>
                    </div>
                </div>
            </div>

            {/* Visi Misi Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Visi */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 h-full">
                        <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                            <Target className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">Visi Desa</h2>
                        <p className="text-xl text-slate-700 font-medium leading-relaxed italic">
                            "Terwujudnya Desa Digital yang Maju, Mandiri, dan Sejahtera Berlandaskan
                            Iman dan Taqwa serta Menguasai Teknologi Informasi."
                        </p>
                    </div>

                    {/* Misi */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-slate-900 flex items-center">
                            <span className="w-8 h-1 bg-indigo-600 rounded-full mr-3"></span>
                            Misi Desa
                        </h2>
                        <div className="space-y-4">
                            {[
                                "Mewujudkan tata kelola pemerintahan desa yang baik, transparan, dan akuntabel berbasis teknologi.",
                                "Meningkatkan kualitas sumber daya manusia melalui pendidikan dan pelatihan.",
                                "Mengembangkan potensi ekonomi lokal melalui BUMDes dan UMKM.",
                                "Meningkatkan kualitas infrastruktur dan lingkungan hidup yang berkelanjutan.",
                                "Melestarikan nilai-nilai sosial budaya dan kearifan lokal."
                            ].map((misi, index) => (
                                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors">
                                    <div className="flex-shrink-0 mt-1">
                                        <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    <p className="text-slate-600">{misi}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-slate-900 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="space-y-2">
                            <div className="text-4xl lg:text-5xl font-bold text-indigo-400">2.5k+</div>
                            <div className="text-slate-400 font-medium">Penduduk</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl lg:text-5xl font-bold text-indigo-400">850</div>
                            <div className="text-slate-400 font-medium">Kepala Keluarga</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl lg:text-5xl font-bold text-indigo-400">4</div>
                            <div className="text-slate-400 font-medium">Dusun</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl lg:text-5xl font-bold text-indigo-400">12</div>
                            <div className="text-slate-400 font-medium">RW</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Geographic Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
                    <div className="grid lg:grid-cols-2">
                        <div className="p-8 lg:p-12 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-2 text-indigo-600 font-semibold mb-4">
                                <Map className="w-5 h-5" />
                                <span>Letak Geografis</span>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">
                                Lokasi Strategis & Potensi Alam
                            </h2>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                Desa Digital terletak di dataran tinggi dengan ketinggian 500 mdpl,
                                menawarkan udara yang sejuk dan tanah yang subur. Wilayah desa dikelilingi
                                oleh perbukitan hijau dan dialiri sungai yang jernih, menjadikannya
                                lokasi yang potensial untuk pertanian dan pariwisata.
                            </p>
                            <div className="space-y-4 text-slate-600">
                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                    <span>Luas Wilayah</span>
                                    <span className="font-semibold text-slate-900">450 Hektar</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                    <span>Batas Utara</span>
                                    <span className="font-semibold text-slate-900">Desa Maju Jaya</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                    <span>Batas Selatan</span>
                                    <span className="font-semibold text-slate-900">Sungai Besar</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative h-64 lg:h-auto bg-slate-100">
                            <img
                                src="https://images.unsplash.com/photo-1572099606223-6e29045d7de3?auto=format&fit=crop&q=80"
                                alt="Peta Desa"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
