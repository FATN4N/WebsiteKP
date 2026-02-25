import LocCard from "./locCard"
import { Button } from "@/components/ui/button"
import api from "@/lib/api"
import { cookies } from 'next/headers'
import { RoomTypes } from "@/app/admin/rooms/room-types/columns"
import VillaCarousel from "../components/villaCarousel"
import Image from "next/image"

// ===== SERVER FUNCTION =====
async function getData(): Promise<RoomTypes[]> {
  const cookieStore = await cookies()
  const headers = { Cookie: cookieStore.toString() }

  try {
    const response = await api.get('web/getallroomtypes', { headers })
    return response.data.data || response.data
  } catch (error) {
    console.error('Failed to fetch data:', error)
    return []
  }
}

// ===== PAGE =====
export default async function Page() {
  const data = await getData()

  return (
    <>
      {/* ===== ABOUT SECTION ===== */}
      <div className="max-w-7xl mx-auto md:px-6 py-10 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT TEXT */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 text-amber-400">
              <span className="h-px w-10 bg-amber-400"></span>
              <span className="text-sm font-medium tracking-widest uppercase">
                Tentang Kami
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-medium leading-tight text-neutral-100">
              Kenyamanan Anda Adalah{" "}
              <span className="text-amber-400">Prioritas</span> Utama.
            </h2>

            <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-xl">
              Nikmati pengalaman menginap berkelas dengan harga yang tetap
              terjangkau. Kami memadukan keindahan alam dengan fasilitas modern.
            </p>

            <ul className="flex gap-6 mt-2 text-sm text-neutral-300 font-medium">
              <li className="flex items-center gap-2">✓ Wi-Fi Kencang</li>
              <li className="flex items-center gap-2">✓ Air Hangat</li>
            </ul>
          </div>

          {/* RIGHT STATS */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "2.5k+", label: "Tamu Bahagia" },
                { num: "4.9", label: "Rating Google" },
                { num: "150+", label: "Review Asli" },
                { num: "24/7", label: "Layanan" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`
                    flex flex-col items-center justify-center p-6
                    rounded-2xl backdrop-blur-md
                    bg-white/5 hover:bg-white/10
                    transition-all duration-300
                    ${i % 2 === 1 ? "mt-8" : "mb-8"}
                  `}
                >
                  <h1 className="text-3xl md:text-4xl font-medium text-amber-400">
                    {stat.num}
                  </h1>
                  <p className="text-xs uppercase tracking-wide text-neutral-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ===== CAROUSEL ===== */}
      <div className="lg:max-w-6xl mx-auto lg:px-5 pb-20 pt-10" id="viewRooms">
        <VillaCarousel data={data} />
      </div>

      {/* ===== TEXT BLOCK ===== */}
      <div className="max-w-md mx-auto pb-20 space-y-4">
        <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
          Nikmati pengalaman menginap berkelas dengan harga yang tetap
          terjangkau. Kami memadukan keindahan alam dengan fasilitas modern.
        </p>
        <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
          Lokasi strategis, suasana tenang, dan pelayanan ramah untuk
          kenyamanan Anda.
        </p>
      </div>

      {/* ===== CTA IMAGE ===== */}
      <div className="relative w-full h-[500px] overflow-hidden rounded-t-3xl">
        <Image
          src="/bgcabin3.webp"
          alt="Suasana Villa Malam Hari"
          fill
          className="object-cover scale-100 hover:scale-105 transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-center text-center p-6">
          <div className="max-w-2xl space-y-3">
            <h3 className="text-2xl md:text-4xl font-medium text-neutral-100">
              Berikan hadiah liburan terbaik <br /> untuk keluarga Anda
            </h3>

            <p className="text-neutral-300 text-sm max-w-lg mx-auto">
              Suasana nyaman, akses mudah ke wisata, dan pengalaman
              menginap tak terlupakan.
            </p>

            <Button
              className="
                mt-4 px-8 py-6 rounded-full
                bg-amber-400 hover:bg-amber-500
                text-black font-medium
                shadow-lg shadow-amber-400/30
                transition-all
              "
            >
              Hubungi Kami
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
