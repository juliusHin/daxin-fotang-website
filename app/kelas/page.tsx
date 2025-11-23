import KelasCard from "@/components/cards/kelas-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data - akan diganti dengan API call
const mockKelas = [
  {
    id: "1",
    nama: "Meditasi Buddhis Dasar",
    vihara: "Vihara Dharma Bhakti",
    jadwal: "Setiap Sabtu",
    jam: "08:00 - 10:00",
    deskripsi: "Kelas meditasi untuk pemula yang ingin belajar teknik dasar meditasi Buddhis."
  },
  {
    id: "2", 
    nama: "Studi Dhamma",
    vihara: "Vihara Metta Karuna",
    jadwal: "Setiap Minggu",
    jam: "13:00 - 15:00",
    deskripsi: "Mempelajari ajaran Buddha Dhamma secara mendalam dengan panduan bhikkhu."
  },
  {
    id: "3",
    nama: "Chanting & Puja",
    vihara: "Vihara Sukhavati",
    jadwal: "Setiap Rabu & Jumat", 
    jam: "18:00 - 19:30",
    deskripsi: "Latihan chanting dan puja bersama untuk meningkatkan konsentrasi spiritual."
  }
]

export default function KelasPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-amber-900">
          Daftar Kelas Kebaktian
        </h1>
        <p className="text-xl text-amber-700 max-w-2xl mx-auto">
          Pilih kelas yang sesuai dengan jadwal dan lokasi Anda. Klik tombol detail untuk informasi lebih lengkap.
        </p>
      </div>

      {/* Kelas Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockKelas.map((kelas) => (
          <KelasCard
            key={kelas.id}
            id={kelas.id}
            nama={kelas.nama}
            vihara={kelas.vihara}
            jadwal={kelas.jadwal}
            jam={kelas.jam}
            deskripsi={kelas.deskripsi}
          />
        ))}
      </div>

      {/* Info Section */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-amber-900">
            Butuh Bantuan Memilih Kelas?
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-lg text-amber-700 mb-4">
            Hubungi kami untuk konsultasi gratis tentang kelas yang paling sesuai dengan kebutuhan spiritual Anda.
          </p>
          <div className="text-lg text-amber-800 font-medium">
            📞 (021) 1234-5678 | 📧 info@vihara.org
          </div>
        </CardContent>
      </Card>
    </div>
  )
}