'use client';

import {
    Target,
    Map,
    CheckCircle2,
    Users,
    Home,
    MapPin,
    Flag
} from 'lucide-react';

export default function ProfilPage() {
    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-indigo-600 text-white p-8 md:p-12">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 max-w-2xl">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-white/30">
                        Profil Desa
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                        Mengenal Lebih Dekat <br />
                        <span className="text-indigo-200">Desa Tatung</span>
                    </h1>
                    <p className="text-lg text-indigo-100 leading-relaxed">
                        Gambaran umum tentang visi, misi, demografi, dan potensi yang dimiliki
                        oleh Desa Tatung sebagai desa yang maju, mandiri, dan berbudaya.
                    </p>
                </div>
            </div>

            {/* Visi Misi Section */}
            <div className="grid md:grid-cols-2 gap-8">
                {/* Visi */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
                        <Target className="w-7 h-7 text-indigo-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Visi Desa</h2>
                    <p className="text-xl text-gray-700 font-medium leading-relaxed italic border-l-4 border-indigo-600 pl-6 py-2">
                        "Terwujudnya Desa Tatung yang Maju, Mandiri, dan Sejahtera Berlandaskan
                        Iman dan Taqwa serta Mengedepankan Pelayanan Prima Berbasis Teknologi."
                    </p>
                </div>

                {/* Misi */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                        <Flag className="w-7 h-7 text-emerald-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Misi Desa</h2>
                    <div className="space-y-4">
                        {[
                            "Mewujudkan tata kelola pemerintahan desa yang transparan dan akuntabel.",
                            "Meningkatkan kualitas SDM melalui pendidikan dan kesehatan.",
                            "Mengembangkan ekonomi kerakyatan berbasis potensi lokal.",
                            "Meningkatkan infrastruktur desa yang merata dan berkualitas.",
                            "Melestarikan nilai-nilai budaya dan kearifan lokal masyarakat."
                        ].map((misi, index) => (
                            <div key={index} className="flex items-start gap-4 group">
                                <div className="flex-shrink-0 mt-1">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform" />
                                </div>
                                <p className="text-gray-600 group-hover:text-gray-900 transition-colors">{misi}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Penduduk', value: '3.452', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Kepala Keluarga', value: '1.120', icon: Home, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Luas Wilayah', value: '450 Ha', icon: Map, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Dusun', value: '4', icon: MapPin, color: 'text-orange-600', bg: 'bg-orange-50' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center group hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div className="text-2xl font-black text-gray-900 mb-1">{stat.value}</div>
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Geographic Section */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <div className="grid lg:grid-cols-2">
                    <div className="p-8 lg:p-12 flex flex-col justify-center space-y-6">
                        <div className="inline-flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
                            <Map className="w-4 h-4" />
                            <span>Letak Geografis</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900">
                            Lokasi Strategis & Potensi Alam
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Desa Tatung terletak di Kecamatan Balong, Kabupaten Ponorogo.
                            Wilayah ini memiliki karakteristik agraris yang kuat dengan bentang alam
                            yang didominasi oleh persawahan produktif dan area pemukiman yang tertata.
                        </p>
                        <div className="space-y-3">
                            {[
                                { label: 'Kecamatan', value: 'Balong' },
                                { label: 'Kabupaten', value: 'Ponorogo' },
                                { label: 'Provinsi', value: 'Jawa Timur' },
                                { label: 'Ketinggian', value: '105 mdpl' }
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                                    <span className="text-sm font-medium text-gray-500">{item.label}</span>
                                    <span className="text-sm font-bold text-gray-900">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative h-80 lg:h-auto min-h-[400px]">
                        <img
                            src="https://images.unsplash.com/photo-1572099606223-6e29045d7de3?auto=format&fit=crop&q=80"
                            alt="Pemandangan Desa"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden"></div>
                        <div className="absolute bottom-6 left-6 right-6 lg:hidden">
                            <p className="text-white font-medium">Lahan Pertanian Desa Tatung</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

