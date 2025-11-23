import { NextRequest, NextResponse } from 'next/server'

interface PendaftaranData {
  nama: string
  telepon: string
  idKelas: string
  tanggalSesi?: string
  usia?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: PendaftaranData = await request.json()
    
    // Validasi input
    const { nama, telepon, idKelas } = body
    
    if (!nama || !telepon || !idKelas) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama, telepon, dan ID kelas wajib diisi"
        },
        { status: 400 }
      )
    }

    // Validasi format telepon (sederhana)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/
    if (!phoneRegex.test(telepon)) {
      return NextResponse.json(
        {
          success: false,
          message: "Format nomor telepon tidak valid"
        },
        { status: 400 }
      )
    }

    // Simulasi penyimpanan ke AppSheet
    // Di implementasi nyata, akan memanggil AppSheet API di sini
    console.log('Menyimpan pendaftaran:', {
      ...body,
      tanggalDaftar: new Date().toISOString(),
      status: 'pending'
    })

    // Simulasi delay API
    await new Promise(resolve => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Pendaftaran berhasil dikirim",
      data: {
        id: `REG${Date.now()}`,
        ...body,
        tanggalDaftar: new Date().toISOString(),
        status: 'pending'
      }
    })

  } catch (error) {
    console.error('Error processing pendaftaran:', error)
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memproses pendaftaran"
      },
      { status: 500 }
    )
  }
}