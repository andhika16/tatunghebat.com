import React from 'react'

const page = () => {
  return (
    <div>
      <section className="relative h-96 hero-bg overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 flex items-center justify-center text-white text-center z-10">
          <div className="px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">SELAMAT DATANG</h2>
            <p className="text-xl md:text-2xl">WEBSITE RESMI PEMERINTAH DESA TATUNG</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-48 bg-linear-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg hover:shadow-xl transition"></div>
          <div className="h-48 bg-linear-to-br from-orange-400 to-orange-600 rounded-lg shadow-lg hover:shadow-xl transition"></div>
          <div className="h-48 bg-linear-to-br from-green-400 to-green-600 rounded-lg shadow-lg hover:shadow-xl transition"></div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          <a href="#surat" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
            <span className="text-sm text-center text-gray-700">Surat Desa</span>
          </a>
          <a href="#lembaga" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"></rect>
              <path d="M3 9h18"></path>
              <path d="M9 21V9"></path>
            </svg>
            <span className="text-sm text-center text-gray-700">Lembaga Desa</span>
          </a>
          <a href="#aparatur" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <span className="text-sm text-center text-gray-700">Aparatur Desa</span>
          </a>
          <a href="#pemerintahan" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
            <span className="text-sm text-center text-gray-700">Pemerintahan</span>
          </a>
          <a href="#informasi" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M2 12h20"></path>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span className="text-sm text-center text-gray-700">Informasi Publik</span>
          </a>
          <a href="#lokasi" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-100 rounded-lg cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span className="text-sm text-center text-gray-700">Lokasi Desa</span>
          </a>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12" id="data">
        <h3 className="text-2xl font-bold text-gray-800 mb-8">Infografis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="text-lg font-semibold mb-4">Komposisi Penduduk</h4>
            <div className="flex items-center justify-center">
              <svg width="200" height="200" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="80" fill="#3b82f6"></circle>
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 180 100 Z" fill="#60a5fa"></path>
                <path d="M 100 100 L 180 100 A 80 80 0 0 1 100 180 Z" fill="#93c5fd"></path>
                <path d="M 100 100 L 100 180 A 80 80 0 0 1 20 100 Z" fill="#1e40af"></path>
              </svg>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-900"></div>
                <span>Laki-laki: 52%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500"></div>
                <span>Perempuan: 48%</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="text-lg font-semibold mb-4">Statistik Penduduk</h4>
            <div className="flex items-end justify-around h-48">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-linear-to-t from-blue-900 to-blue-600 rounded-t flex items-end justify-center pb-2 text-white text-xs font-bold" >60%</div>
                <span className="text-xs text-gray-600">2021</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-linear-to-t from-blue-900 to-blue-600 rounded-t flex items-end justify-center pb-2 text-white text-xs font-bold" >75%</div>
                <span className="text-xs text-gray-600">2022</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-linear-to-t from-blue-900 to-blue-600 rounded-t flex items-end justify-center pb-2 text-white text-xs font-bold" >85%</div>
                <span className="text-xs text-gray-600">2023</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-linear-to-t from-blue-900 to-blue-600 rounded-t flex items-end justify-center pb-2 text-white text-xs font-bold" >95%</div>
                <span className="text-xs text-gray-600">2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12" id="berita">
        <h3 className="text-2xl font-bold text-gray-800 mb-8">Portal</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-amber-400 to-amber-600"></div>
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-2">15 Agustus 2025</p>
              <h4 className="font-semibold text-gray-800">Penyerahan Ijazah Paket C ke 7 Penduduk Desa</h4>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-green-400 to-green-600"></div>
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-2">12 Agustus 2025</p>
              <h4 className="font-semibold text-gray-800">Kegiatan Gotong Royong Masyarakat</h4>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-purple-400 to-purple-600"></div>
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-2">10 Agustus 2025</p>
              <h4 className="font-semibold text-gray-800">Sosialisasi Program Desa Digital</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-8">Artikel Desa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-blue-400 to-blue-600 my-2"></div>
            <p className="text-xs text-gray-500 mb-2">15 Agustus 2025</p>
            <h4 className="font-semibold text-gray-800 mb-3">Indahnya warga desa dalam rangka 17 Agustus</h4>
            <p className="text-sm text-gray-600 mb-4">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <a href="#" className="text-blue-600 text-sm font-medium hover:underline">Selengkapnya →</a>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-blue-400 to-blue-600 my-2"></div>
            <p className="text-xs text-gray-500 mb-2">12 Agustus 2025</p>
            <h4 className="font-semibold text-gray-800 mb-3">Program pembangunan infrastruktur desa tahun 2025</h4>
            <p className="text-sm text-gray-600 mb-4">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <a href="#" className="text-blue-600 text-sm font-medium hover:underline">Selengkapnya →</a>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-blue-400 to-blue-600 my-2"></div>
            <p className="text-xs text-gray-500 mb-2">10 Agustus 2025</p>
            <h4 className="font-semibold text-gray-800 mb-3">Pelaksanaan program kampung KB di Desa Tatung</h4>
            <p className="text-sm text-gray-600 mb-4">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <a href="#" className="text-blue-600 text-sm font-medium hover:underline">Selengkapnya →</a>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-br from-blue-400 to-blue-600 my-2"></div>
            <p className="text-xs text-gray-500 mb-2">08 Agustus 2025</p>
            <h4 className="font-semibold text-gray-800 mb-3">Kegiatan posyandu dan kesehatan masyarakat</h4>
            <p className="text-sm text-gray-600 mb-4">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <a href="#" className="text-blue-600 text-sm font-medium hover:underline">Selengkapnya →</a>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12" id="aparatur">
        <h3 className="text-2xl font-bold text-gray-800 mb-8">Aparatur Desa</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-b from-blue-200 to-green-400">
              <div className="flex justify-center pt-8">
                <div className="w-24 h-24 bg-linear-to-br from-gray-400 to-gray-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            </div>
            <div className="p-4 text-center">
              <h4 className="font-semibold text-gray-800">Budi Santoso</h4>
              <p className="text-sm text-gray-600">Kepala Desa</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-b from-blue-200 to-green-400">
              <div className="flex justify-center pt-8">
                <div className="w-24 h-24 bg-linear-to-br from-gray-400 to-gray-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            </div>
            <div className="p-4 text-center">
              <h4 className="font-semibold text-gray-800">Siti Aminah</h4>
              <p className="text-sm text-gray-600">Sekretaris Desa</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-b from-blue-200 to-green-400">
              <div className="flex justify-center pt-8">
                <div className="w-24 h-24 bg-linear-to-br from-gray-400 to-gray-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            </div>
            <div className="p-4 text-center">
              <h4 className="font-semibold text-gray-800">Ahmad Yani</h4>
              <p className="text-sm text-gray-600">Kaur Pemerintahan</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-linear-to-b from-blue-200 to-green-400">
              <div className="flex justify-center pt-8">
                <div className="w-24 h-24 bg-linear-to-br from-gray-400 to-gray-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            </div>
            <div className="p-4 text-center">
              <h4 className="font-semibold text-gray-800">Dewi Lestari</h4>
              <p className="text-sm text-gray-600">Kaur Kesejahteraan</p>
            </div>
          </div>
        </div>
      </section>
    </div>

  )
}
export default page