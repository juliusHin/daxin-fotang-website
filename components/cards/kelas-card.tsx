import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface KelasCardProps {
  id: string
  nama: string
  vihara: string
  jadwal: string
  jam: string
  deskripsi?: string
}

export default function KelasCard({ id, nama, vihara, jadwal, jam, deskripsi }: KelasCardProps) {
  return (
    <Card className="border-2 border-amber-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="text-2xl text-amber-900">{nama}</CardTitle>
        <CardDescription className="text-lg text-amber-700 font-medium">
          📍 {vihara}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {deskripsi && (
          <p className="text-gray-700 text-lg leading-relaxed">
            {deskripsi}
          </p>
        )}
        <div className="space-y-2">
          <div className="flex items-center text-lg">
            <span className="font-semibold text-amber-800 mr-2">📅</span>
            <span className="text-gray-700">{jadwal}</span>
          </div>
          <div className="flex items-center text-lg">
            <span className="font-semibold text-amber-800 mr-2">🕐</span>
            <span className="text-gray-700">{jam}</span>
          </div>
        </div>
        <div className="flex gap-3 pt-4">
          <Button asChild size="lg" className="flex-1 text-lg py-3 h-auto bg-amber-600 hover:bg-amber-700">
            <Link href={`/kelas/${id}`}>
              Lihat Detail
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="flex-1 text-lg py-3 h-auto border-2 border-amber-600 text-amber-700 hover:bg-amber-50">
            <Link href={`/daftar?kelas=${id}`}>
              Daftar
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}