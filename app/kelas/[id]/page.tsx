import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface KelasDetailProps {
  params: {
    id: string
  }
}

// Mock data - akan diganti dengan API call berdasarkan ID
const getKelasDetail = (id: string) => {
  const kelasData = {
    "1": {
      id: "1",
      nama: "Meditasi Buddhis Dasar",
      vihara: "Vihara Dharma Bhakti",
      alamat: "Jl. Dharma No. 123, Jakarta",
      jadwal: "Setiap Sabtu",
      jam: "08:00 - 10:00",
      deskripsi: "Kelas meditasi untuk pemula yang ingin belajar teknik dasar meditasi Buddhis. Kelas ini cocok untuk semua usia, terutama para lansia yang ingin menemukan ketenangan batin.",
      pengajar: "Bhikkhu Dhammavaro",
      biaya: "Gratis (donasi sukarela)",
      kapasitas: "20 orang",
      fasilitas: "Meditation hall, parkir luas, kursi roda, AC"
    },
    "2": {
      id: "2",
      nama: "Studi Dhamma", 
      vihara: "Vihara Metta Karuna",
      alamat: "Jl. Metta No. 45, Jakarta",
      jadwal: "Setiap Minggu",
      jam: "13:00 - 15:00", 
      deskripsi: "Mempelajari ajaran Buddha Dhamma secara mendalam dengan panduan bhikkhu. Fokus pada penerapan Dhamma dalam kehidupan sehari-hari.",
      pengajar: "Bhikkhu Mettavihari",
      biaya: "Gratis (donasi sukarela)",
      kapasitas: "30 orang",
      fasilitas: "Dhamma hall, perpustakaan, parkir, AC"
    },
    "3": {
      id: "3",
      nama: "Chanting & Puja",
      vihara: "Vihara Sukhavati", 
      alamat: "Jl. Sukhavati No. 78, Jakarta",
      jadwal: "Setiap Rabu & Jumat",
      jam: "18:00 - 19:30",
      deskripsi: "Latihan chanting dan puja bersama untuk meningkatkan konsentrasi spiritual. Membuat pikiran menjadi tenang dan fokus.",
      pengajar: "Bhikkhu Sukhavati",
      biaya: "Gratis",
      kapasitas: "50 orang",
      fasilitas: "Main shrine hall, sound system, parkir"
    }
  }
  
  return kelasData[id as keyof typeof kelasData] || null
}

export default function KelasDetailPage({ params }: KelasDetailProps) {
  const kelas = getKelasDetail(params.id)
  
  if (!kelas) {
    return (
      <div className="text-center space-y-6 py-12">
        <h1 className="text-3xl font-bold text-amber-900">Kelas Tidak Ditemukan</h1>
        <p className="text-lg text-amber-700">Maaf, kelas yang Anda cari tidak tersedia.</p>
        <Button asChild size="lg" className="text-lg px-6 py-3 h-auto">
          <Link href="/kelas">Kembali ke Daftar Kelas</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-amber-900">{kelas.nama}</h1>
        <p className="text-xl text-amber-700">📍 {kelas.vihara}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informasi Utama */}
          <Card className="border-2 border-amber-200">
            <CardHeader>
              <CardTitle className="text-2xl text-amber-900">Informasi Kelas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-amber-800 text-lg mb-1">📅 Jadwal</p>
                  <p className="text-lg text-gray-700">{kelas.jadwal}</p>
                </div>
                <div>
                  <p className="font-semibold text-amber-800 text-lg mb-1">🕐 Waktu</p>
                  <p className="text-lg text-gray-700">{kelas.jam}</p>
                </div>
                <div>
                  <p className="font-semibold text-amber-800 text-lg mb-1">👤 Pengajar</p>
                  <p className="text-lg text-gray-700">{kelas.pengajar}</p>
                </div>
                <div>
                  <p className="font-semibold text-amber-800 text-lg mb-1">💰 Biaya</p>
                  <p className="text-lg text-gray-700">{kelas.biaya}</p>
                </div>
              </div>
              
              <div>
                <p className="font-semibold text-amber-800 text-lg mb-2">📝 Deskripsi</p>
                <p className="text-lg text-gray-700 leading-relaxed">{kelas.deskripsi}</p>
              </div>
            </CardContent>
          </Card>

          {/* Lokasi */}
          <Card className="border-2 border-amber-200">
            <CardHeader>
              <CardTitle className="text-2xl text-amber-900">Lokasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-semibold text-amber-800 text-lg mb-1">🏛️ Vihara</p>
                <p className="text-lg text-gray-700">{kelas.vihara}</p>
              </div>
              <div>
                <p className="font-semibold text-amber-800 text-lg mb-1">📍 Alamat</p>
                <p className="text-lg text-gray-700">{kelas.alamat}</p>
              </div>
              <div>
                <p className="font-semibold text-amber-800 text-lg mb-1">🏠 Fasilitas</p>
                <p className="text-lg text-gray-700">{kelas.fasilitas}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pendaftaran */}
          <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
            <CardHeader>
              <CardTitle className="text-2xl text-amber-900 text-center">Daftar Kelas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-lg text-amber-700 mb-2">Kapasitas: {kelas.kapasitas}</p>
                <p className="text-lg text-green-700 font-semibold mb-4">Tersedia!</p>
              </div>
              <Button asChild size="lg" className="w-full text-lg py-4 h-auto bg-amber-600 hover:bg-amber-700">
                <Link href={`/daftar?kelas=${kelas.id}`}>
                  Daftar Sekarang
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full text-lg py-4 h-auto border-2 border-amber-600 text-amber-700 hover:bg-amber-50">
                <Link href="/kelas">
                  Lihat Kelas Lain
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Kontak */}
          <Card className="border-2 border-amber-200">
            <CardHeader>
              <CardTitle className="text-xl text-amber-900">Butuh Bantuan?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-lg text-gray-700">📞 (021) 1234-5678</p>
              <p className="text-lg text-gray-700">📧 info@vihara.org</p>
              <p className="text-lg text-gray-700">💬 WhatsApp: 0812-3456-7890</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}