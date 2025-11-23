"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Mock data untuk admin
const mockKelas = [
  {
    id: "1",
    nama: "Meditasi Buddhis Dasar",
    vihara: "Vihara Dharma Bhakti",
    jadwal: "Setiap Sabtu",
    jam: "08:00 - 10:00",
    status: "aktif",
    pendaftar: 15
  },
  {
    id: "2", 
    nama: "Studi Dhamma",
    vihara: "Vihara Metta Karuna",
    jadwal: "Setiap Minggu",
    jam: "13:00 - 15:00",
    status: "aktif",
    pendaftar: 8
  },
  {
    id: "3",
    nama: "Chanting & Puja",
    vihara: "Vihara Sukhavati",
    jadwal: "Setiap Rabu & Jumat", 
    jam: "18:00 - 19:30",
    status: "aktif",
    pendaftar: 22
  }
]

const mockPendaftar = [
  {
    id: "REG1",
    nama: "Budi Santoso",
    telepon: "0812-3456-7890",
    idKelas: "1",
    namaKelas: "Meditasi Buddhis Dasar",
    tanggalDaftar: "2024-01-15",
    status: "confirmed"
  },
  {
    id: "REG2",
    nama: "Siti Maryam",
    telepon: "0813-9876-5432",
    idKelas: "2",
    namaKelas: "Studi Dhamma",
    tanggalDaftar: "2024-01-16",
    status: "pending"
  },
  {
    id: "REG3",
    nama: "Ahmad Wijaya",
    telepon: "0815-2468-1357",
    idKelas: "3",
    namaKelas: "Chanting & Puja",
    tanggalDaftar: "2024-01-17",
    status: "confirmed"
  }
]

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [activeTab, setActiveTab] = useState("kelas")
  const [loginError, setLoginError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple login check (dalam implementasi nyata gunakan authentication yang proper)
    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true)
      setLoginError("")
    } else {
      setLoginError("Username atau password salah")
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto mt-20">
        <Card className="border-2 border-amber-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-amber-900">Login Admin</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-lg font-semibold text-amber-800">
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-lg py-3 px-4 h-auto"
                  placeholder="Masukkan username"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-lg font-semibold text-amber-800">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-lg py-3 px-4 h-auto"
                  placeholder="Masukkan password"
                  required
                />
              </div>
              {loginError && (
                <p className="text-red-600 text-lg">{loginError}</p>
              )}
              <Button
                type="submit"
                size="lg"
                className="w-full text-lg py-3 h-auto bg-amber-600 hover:bg-amber-700"
              >
                Login
              </Button>
              <p className="text-sm text-gray-600 text-center">
                Demo: username: admin, password: admin123
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-amber-900">Admin Dashboard</h1>
        <Button
          variant="outline"
          size="lg"
          className="text-lg px-6 py-3 h-auto border-2 border-amber-600 text-amber-700 hover:bg-amber-50"
          onClick={() => setIsLoggedIn(false)}
        >
          Logout
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b-2 border-amber-200">
        <Button
          variant={activeTab === "kelas" ? "default" : "ghost"}
          size="lg"
          className={`text-lg px-6 py-3 h-auto ${
            activeTab === "kelas" 
              ? "bg-amber-600 hover:bg-amber-700" 
              : "text-amber-700 hover:bg-amber-50"
          }`}
          onClick={() => setActiveTab("kelas")}
        >
          Daftar Kelas
        </Button>
        <Button
          variant={activeTab === "pendaftar" ? "default" : "ghost"}
          size="lg"
          className={`text-lg px-6 py-3 h-auto ${
            activeTab === "pendaftar" 
              ? "bg-amber-600 hover:bg-amber-700" 
              : "text-amber-700 hover:bg-amber-50"
          }`}
          onClick={() => setActiveTab("pendaftar")}
        >
          Data Pendaftar
        </Button>
      </div>

      {/* Content */}
      {activeTab === "kelas" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-amber-900">Manajemen Kelas</h2>
            <Button size="lg" className="text-lg px-6 py-3 h-auto bg-green-600 hover:bg-green-700">
              + Tambah Kelas
            </Button>
          </div>
          
          <div className="grid gap-6">
            {mockKelas.map((kelas) => (
              <Card key={kelas.id} className="border-2 border-amber-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-amber-900">{kelas.nama}</CardTitle>
                      <p className="text-lg text-amber-700 mt-1">📍 {kelas.vihara}</p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        kelas.status === "aktif" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-gray-100 text-gray-800"
                      }`}>
                        {kelas.status}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 text-lg">
                    <div>
                      <span className="font-semibold text-amber-800">📅 Jadwal:</span>
                      <p className="text-gray-700">{kelas.jadwal}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-800">🕐 Waktu:</span>
                      <p className="text-gray-700">{kelas.jam}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-800">👥 Pendaftar:</span>
                      <p className="text-gray-700">{kelas.pendaftar} orang</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <Button size="lg" variant="outline" className="text-lg px-4 py-2 h-auto">
                      Edit
                    </Button>
                    <Button size="lg" variant="outline" className="text-lg px-4 py-2 h-auto text-red-600 border-red-300 hover:bg-red-50">
                      Hapus
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "pendaftar" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-amber-900">Data Pendaftar</h2>
            <Button size="lg" variant="outline" className="text-lg px-6 py-3 h-auto border-2 border-amber-600 text-amber-700 hover:bg-amber-50">
              📥 Export Data
            </Button>
          </div>

          <Card className="border-2 border-amber-200">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-amber-50 border-b-2 border-amber-200">
                    <tr>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">ID</th>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">Nama</th>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">Telepon</th>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">Kelas</th>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">Tanggal Daftar</th>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">Status</th>
                      <th className="text-left p-4 text-lg font-semibold text-amber-900">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockPendaftar.map((pendaftar) => (
                      <tr key={pendaftar.id} className="border-b border-amber-100 hover:bg-amber-50">
                        <td className="p-4 text-lg text-gray-700">{pendaftar.id}</td>
                        <td className="p-4 text-lg text-gray-700">{pendaftar.nama}</td>
                        <td className="p-4 text-lg text-gray-700">{pendaftar.telepon}</td>
                        <td className="p-4 text-lg text-gray-700">{pendaftar.namaKelas}</td>
                        <td className="p-4 text-lg text-gray-700">{pendaftar.tanggalDaftar}</td>
                        <td className="p-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                            pendaftar.status === "confirmed" 
                              ? "bg-green-100 text-green-800" 
                              : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {pendaftar.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="text-sm">
                              Konfirmasi
                            </Button>
                            <Button size="sm" variant="outline" className="text-sm text-red-600 border-red-300 hover:bg-red-50">
                              Hapus
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}