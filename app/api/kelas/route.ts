import { NextResponse } from 'next/server'

// Mock data - akan diganti dengan AppSheet API
const mockKelas = [
  {
    id: "1",
    nama: "Meditasi Buddhis Dasar",
    vihara: "Vihara Dharma Bhakti",
    jadwal: "Setiap Sabtu",
    jam: "08:00 - 10:00",
    deskripsi: "Kelas meditasi untuk pemula yang ingin belajar teknik dasar meditasi Buddhis.",
    status: "aktif"
  },
  {
    id: "2", 
    nama: "Studi Dhamma",
    vihara: "Vihara Metta Karuna",
    jadwal: "Setiap Minggu",
    jam: "13:00 - 15:00",
    deskripsi: "Mempelajari ajaran Buddha Dhamma secara mendalam dengan panduan bhikkhu.",
    status: "aktif"
  },
  {
    id: "3",
    nama: "Chanting & Puja",
    vihara: "Vihara Sukhavati",
    jadwal: "Setiap Rabu & Jumat", 
    jam: "18:00 - 19:30",
    deskripsi: "Latihan chanting dan puja bersama untuk meningkatkan konsentrasi spiritual.",
    status: "aktif"
  }
]

export async function GET() {
  try {
    // Filter hanya kelas aktif
    const kelasAktif = mockKelas.filter(kelas => kelas.status === "aktif")
    
    return NextResponse.json({
      success: true,
      data: kelasAktif,
      message: "Data kelas berhasil diambil"
    })
  } catch (error) {
    console.error('Error fetching kelas:', error)
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data kelas"
      },
      { status: 500 }
    )
  }
}