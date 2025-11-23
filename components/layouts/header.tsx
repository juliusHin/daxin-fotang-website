"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-amber-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold text-amber-900">
              Kelas Kebaktian Vihara
            </h1>
            <p className="text-lg text-amber-700 mt-1">
              Pusat Informasi dan Pendaftaran Kelas
            </p>
          </div>
          
          <nav className="flex flex-wrap gap-3 justify-center">
            <Button asChild variant="outline" size="lg" className="text-lg px-6 py-3 h-auto">
              <Link href="/">Beranda</Link>
            </Button>
            <Button asChild size="lg" className="text-lg px-6 py-3 h-auto bg-amber-600 hover:bg-amber-700">
              <Link href="/kelas">Lihat Kelas</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-6 py-3 h-auto">
              <Link href="/daftar">Pendaftaran</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="text-lg px-6 py-3 h-auto">
              <Link href="/admin">Admin</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}