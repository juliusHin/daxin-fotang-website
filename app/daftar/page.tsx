"use client"

import { useState, useEffect, Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

function DaftarPageContent() {
  const searchParams = useSearchParams()
  const [kelasId, setKelasId] = useState("")
  
  useEffect(() => {
    setKelasId(searchParams.get("kelas") || "")
  }, [searchParams])
  const [formData, setFormData] = useState({
    nama: "",
    telepon: "",
    usia: "",
    idKelas: kelasId || "",
    tanggalSesi: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulasi API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 2000)
  }

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <Card className="border-2 border-green-200 bg-green-50">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-green-800">✅ Pendaftaran Berhasil!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-lg text-green-700">
              Terima kasih telah mendaftar. Kami akan menghubungi Anda segera untuk konfirmasi.
            </p>
            <div className="space-y-2">
              <p className="text-lg font-semibold text-green-800">Detail Pendaftaran:</p>
              <p className="text-lg text-gray-700">Nama: {formData.nama}</p>
              <p className="text-lg text-gray-700">Telepon: {formData.telepon}</p>
              <p className="text-lg text-gray-700">ID Kelas: {formData.idKelas}</p>
            </div>
            <div className="flex gap-4 justify-center pt-4">
              <Button asChild size="lg" className="text-lg px-6 py-3 h-auto">
                <Link href="/kelas">Lihat Kelas Lain</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-6 py-3 h-auto">
                <Link href="/">Kembali ke Beranda</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-amber-900">Formulir Pendaftaran</h1>
        <p className="text-xl text-amber-700">
          Isi formulir di bawah ini untuk mendaftar kelas kebaktian
        </p>
      </div>

      {/* Form */}
      <Card className="border-2 border-amber-200">
        <CardHeader>
          <CardTitle className="text-2xl text-amber-900">Data Pendaftar</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nama Lengkap */}
            <div className="space-y-2">
              <Label htmlFor="nama" className="text-lg font-semibold text-amber-800">
                Nama Lengkap *
              </Label>
              <Input
                id="nama"
                name="nama"
                type="text"
                value={formData.nama}
                onChange={handleInputChange}
                required
                className="text-lg py-3 px-4 h-auto"
                placeholder="Masukkan nama lengkap Anda"
              />
            </div>

            {/* Nomor Telepon */}
            <div className="space-y-2">
              <Label htmlFor="telepon" className="text-lg font-semibold text-amber-800">
                Nomor Telepon *
              </Label>
              <Input
                id="telepon"
                name="telepon"
                type="tel"
                value={formData.telepon}
                onChange={handleInputChange}
                required
                className="text-lg py-3 px-4 h-auto"
                placeholder="Contoh: 0812-3456-7890"
              />
            </div>

            {/* Usia */}
            <div className="space-y-2">
              <Label htmlFor="usia" className="text-lg font-semibold text-amber-800">
                Usia (opsional)
              </Label>
              <Input
                id="usia"
                name="usia"
                type="number"
                value={formData.usia}
                onChange={handleInputChange}
                className="text-lg py-3 px-4 h-auto"
                placeholder="Contoh: 65"
              />
            </div>

            {/* ID Kelas */}
            <div className="space-y-2">
              <Label htmlFor="idKelas" className="text-lg font-semibold text-amber-800">
                ID Kelas *
              </Label>
              <Input
                id="idKelas"
                name="idKelas"
                type="text"
                value={formData.idKelas}
                onChange={handleInputChange}
                required
                className="text-lg py-3 px-4 h-auto"
                placeholder="Masukkan ID kelas yang dipilih"
              />
              <p className="text-sm text-amber-600">
                ID kelas bisa dilihat di halaman daftar kelas
              </p>
            </div>

            {/* Tanggal Sesi */}
            <div className="space-y-2">
              <Label htmlFor="tanggalSesi" className="text-lg font-semibold text-amber-800">
                Tanggal Sesi (opsional)
              </Label>
              <Input
                id="tanggalSesi"
                name="tanggalSesi"
                type="date"
                value={formData.tanggalSesi}
                onChange={handleInputChange}
                className="text-lg py-3 px-4 h-auto"
              />
              <p className="text-sm text-amber-600">
                Isi jika kelas memiliki beberapa sesi tanggal
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="flex-1 text-lg py-4 h-auto bg-amber-600 hover:bg-amber-700"
              >
                {isSubmitting ? "Mengirim..." : "Daftar Sekarang"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="flex-1 text-lg py-4 h-auto border-2 border-amber-600 text-amber-700 hover:bg-amber-50"
                asChild
              >
                <Link href="/kelas">Batal</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Info Section */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200">
        <CardHeader>
          <CardTitle className="text-xl text-amber-900">Informasi Penting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-lg text-amber-700">
            • Pastikan data yang diisi sudah benar
          </p>
          <p className="text-lg text-amber-700">
            • Kami akan menghubungi Anda untuk konfirmasi
          </p>
          <p className="text-lg text-amber-700">
            • Datang 15 menit sebelum kelas dimulai
          </p>
          <p className="text-lg text-amber-700">
            • Bawa pakaian yang nyaman dan sopan
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export default function DaftarPage() {
  return (
    <Suspense fallback={<div className="text-center py-12"><p className="text-xl">Memuat...</p></div>}>
      <DaftarPageContent />
    </Suspense>
  )
}