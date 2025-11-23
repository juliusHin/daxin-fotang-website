import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-5xl font-bold text-amber-900 leading-tight">
          Selamat Datang di<br/>Kelas Kebaktian Vihara
        </h1>
        <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
          Temukan kelas kebaktian yang sesuai untuk Anda. Daftar dengan mudah dan bergabunglah 
          dengan komunitas spiritual kami di berbagai vihara.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button asChild size="lg" className="text-xl px-8 py-6 h-auto bg-amber-600 hover:bg-amber-700">
            <Link href="/kelas">
              Lihat Kelas Kebaktian
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-xl px-8 py-6 h-auto border-2 border-amber-600 text-amber-700 hover:bg-amber-50">
            <Link href="/daftar">
              Daftar Sekarang
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8">
        <Card className="border-2 border-amber-200 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-amber-900">Mudah Diakses</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <CardDescription className="text-lg text-amber-700">
              Website dirancang khusus untuk lansia dengan teks besar dan navigasi sederhana
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-amber-900">Berbagai Kelas</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <CardDescription className="text-lg text-amber-700">
              Pilih dari berbagai jenis kelas kebaktian di beberapa lokasi vihara
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-amber-900">Daftar Online</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <CardDescription className="text-lg text-amber-700">
              Mendaftar kelas menjadi lebih mudah dengan formulir online yang sederhana
            </CardDescription>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold text-amber-900 mb-4">
          Siap Bergabung dengan Kelas Kebaktian?
        </h2>
        <p className="text-xl text-amber-700 mb-8">
          Jangan lewatkan kesempatan untuk memperdalam pemahaman spiritual Anda
        </p>
        <Button asChild size="lg" className="text-xl px-8 py-6 h-auto bg-amber-600 hover:bg-amber-700">
          <Link href="/kelas">
            Lihat Jadwal Kelas
          </Link>
        </Button>
      </section>
    </div>
  )
}
