// AppSheet API Configuration
const APPSHEET_CONFIG = {
  appId: process.env.APPSHEET_APP_ID || '',
  apiKey: process.env.APPSHEET_API_KEY || '',
  baseUrl: 'https://api.appsheet.com/api/v2'
}

// Interface untuk data kelas
export interface Kelas {
  id: string
  nama: string
  vihara: string
  jadwal: string
  jam: string
  deskripsi?: string
  status: 'aktif' | 'non-aktif'
  kapasitas?: number
  pengajar?: string
  biaya?: string
  alamat?: string
  fasilitas?: string
}

// Interface untuk data pendaftaran
export interface Pendaftaran {
  id?: string
  nama: string
  telepon: string
  idKelas: string
  tanggalSesi?: string
  usia?: string
  tanggalDaftar?: string
  status?: 'pending' | 'confirmed' | 'cancelled'
}

// Fungsi untuk mengambil data kelas dari AppSheet
export async function getClassesFromAppSheet(): Promise<{ success: boolean; data: Kelas[]; message: string }> {
  try {
    if (!APPSHEET_CONFIG.appId || !APPSHEET_CONFIG.apiKey) {
      throw new Error('AppSheet configuration missing')
    }

    const response = await fetch(`${APPSHEET_CONFIG.baseUrl}/tables/Kelas/rows`, {
      method: 'GET',
      headers: {
        'ApplicationAccessKey': APPSHEET_CONFIG.apiKey,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    
    // Filter hanya kelas aktif
    const kelasAktif = result.rows?.filter((kelas: any) => kelas.status === 'aktif') || []
    
    return {
      success: true,
      data: kelasAktif,
      message: "Data kelas berhasil diambil dari AppSheet"
    }
  } catch (error) {
    console.error('Error fetching from AppSheet:', error)
    return {
      success: false,
      data: [],
      message: error instanceof Error ? error.message : "Gagal mengambil data dari AppSheet"
    }
  }
}

// Fungsi untuk mengirim pendaftaran ke AppSheet
export async function submitRegistrationToAppSheet(data: Pendaftaran): Promise<{ success: boolean; data?: any; message: string }> {
  try {
    if (!APPSHEET_CONFIG.appId || !APPSHEET_CONFIG.apiKey) {
      throw new Error('AppSheet configuration missing')
    }

    const registrationData = {
      ...data,
      tanggalDaftar: new Date().toISOString(),
      status: 'pending'
    }

    const response = await fetch(`${APPSHEET_CONFIG.baseUrl}/tables/Pendaftaran/rows`, {
      method: 'POST',
      headers: {
        'ApplicationAccessKey': APPSHEET_CONFIG.apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        Rows: [registrationData]
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    
    return {
      success: true,
      data: result,
      message: "Pendaftaran berhasil dikirim ke AppSheet"
    }
  } catch (error) {
    console.error('Error submitting to AppSheet:', error)
    return {
      success: false,
      message: error instanceof Error ? error.message : "Gagal mengirim data ke AppSheet"
    }
  }
}

// Fungsi untuk mengambil data pendaftar dari AppSheet
export async function getRegistrationsFromAppSheet(): Promise<{ success: boolean; data: any[]; message: string }> {
  try {
    if (!APPSHEET_CONFIG.appId || !APPSHEET_CONFIG.apiKey) {
      throw new Error('AppSheet configuration missing')
    }

    const response = await fetch(`${APPSHEET_CONFIG.baseUrl}/tables/Pendaftaran/rows`, {
      method: 'GET',
      headers: {
        'ApplicationAccessKey': APPSHEET_CONFIG.apiKey,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    
    return {
      success: true,
      data: result.rows || [],
      message: "Data pendaftar berhasil diambil dari AppSheet"
    }
  } catch (error) {
    console.error('Error fetching registrations from AppSheet:', error)
    return {
      success: false,
      data: [],
      message: error instanceof Error ? error.message : "Gagal mengambil data pendaftar dari AppSheet"
    }
  }
}

// Fungsi untuk update status pendaftaran di AppSheet
export async function updateRegistrationStatus(registrationId: string, status: 'confirmed' | 'cancelled'): Promise<{ success: boolean; message: string }> {
  try {
    if (!APPSHEET_CONFIG.appId || !APPSHEET_CONFIG.apiKey) {
      throw new Error('AppSheet configuration missing')
    }

    const response = await fetch(`${APPSHEET_CONFIG.baseUrl}/tables/Pendaftaran/rows`, {
      method: 'PUT',
      headers: {
        'ApplicationAccessKey': APPSHEET_CONFIG.apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        Rows: [{
          id: registrationId,
          status: status
        }]
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return {
      success: true,
      message: `Status pendaftaran berhasil diupdate menjadi ${status}`
    }
  } catch (error) {
    console.error('Error updating registration status:', error)
    return {
      success: false,
      message: error instanceof Error ? error.message : "Gagal update status pendaftaran"
    }
  }
}