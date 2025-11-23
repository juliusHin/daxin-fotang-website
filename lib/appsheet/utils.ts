// Utility functions untuk AppSheet integration

export function formatPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  
  // Format untuk nomor Indonesia
  if (cleaned.startsWith('0')) {
    return cleaned
  } else if (cleaned.startsWith('62')) {
    return '0' + cleaned.slice(2)
  }
  
  return cleaned
}

export function validatePhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '')
  
  // Minimal 10 digit, maksimal 13 digit
  return cleaned.length >= 10 && cleaned.length <= 13
}

export function generateRegistrationId(): string {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `REG${timestamp}${random}`
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0] // YYYY-MM-DD format
}

export function formatDateTime(date: Date): string {
  return date.toISOString() // Full ISO format
}

export function calculateAge(birthDate: string): number {
  const birth = new Date(birthDate)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

export function isClassFull(kapasitas: number, currentPendaftar: number): boolean {
  return currentPendaftar >= kapasitas
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'confirmed':
      return 'bg-green-100 text-green-800'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'cancelled':
      return 'bg-red-100 text-red-800'
    case 'aktif':
      return 'bg-green-100 text-green-800'
    case 'non-aktif':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export function getStatusText(status: string): string {
  switch (status) {
    case 'confirmed':
      return 'Dikonfirmasi'
    case 'pending':
      return 'Menunggu Konfirmasi'
    case 'cancelled':
      return 'Dibatalkan'
    case 'aktif':
      return 'Aktif'
    case 'non-aktif':
      return 'Tidak Aktif'
    default:
      return status
  }
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR'
  }).format(amount)
}

export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}