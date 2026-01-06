export default function PublicFooter() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-6 px-3">
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-4 gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-7 h-7 bg-gradient-to-r from-indigo-600 to-purple-600  flex items-center justify-center">
              <span className="text-xl font-bold">🏘️</span>
            </div>
            <span className="text-2xl font-bold">Desa Digital</span>
          </div>
          <p className="text-gray-400 max-w-md">
            Layanan administrasi desa online yang cepat, transparan, dan mudah diakses oleh seluruh warga.
          </p>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-3">Layanan</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/layanan" className="hover:text-white transition-colors">Surat Domisili</a></li>
            <li><a href="/layanan" className="hover:text-white transition-colors">Surat Tidak Mampu</a></li>
            <li><a href="/layanan" className="hover:text-white transition-colors">Pengantar Nikah</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-3">Kontak</h3>
          <div className="space-y-2 text-gray-400">
            <p>📞 (021) 1234-5678</p>
            <p>✉️ desa.digital@gmail.com</p>
            <p>📍 Jl. Desa Digital No. 1</p>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-3">Jam Operasional</h3>
          <div className="text-gray-400 space-y-1">
            <p>Senin - Jumat: 08.00 - 16.00</p>
            <p>Sabtu: 08.00 - 12.00</p>
            <p>Minggu: Tutup</p>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
        <p>&copy; 2025 Desa Digital. Dibuat dengan ❤️ untuk warga tercinta.</p>
      </div>
    </footer>
  )
}



