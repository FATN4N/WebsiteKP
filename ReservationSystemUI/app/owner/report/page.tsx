"use client"

import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import api from "@/lib/api"

import { GiTakeMyMoney } from "react-icons/gi"
import { MdPeople } from "react-icons/md"
import { SlGraph } from "react-icons/sl"

import { Skeleton } from "@/components/ui/skeleton"
import { SkeletonCard } from "@/app/components/skeletonCard"

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

/* ================= TYPES ================= */
type Room = {
  id?: number
  name: string
  is_occupied: boolean
  current_month_income: number
  current_month_bookings: number
  next_checkin: string
  roomtype: {
    name: string
    media_path?: string
  }
}

type Report = {
  monthly_income: number
  monthly_occupancy: number
  upcoming_guests: number
  chart_income: number[]
  chart_reservations: number[]
  rooms: Room[]
}

/* ================= CONST ================= */
const MONTHS = [
  "Jan","Feb","Mar","Apr","Mei","Jun",
  "Jul","Agu","Sep","Okt","Nov","Des"
]

const chartConfig = {
  income: { label: "Pendapatan", color: "#2563eb" },
  reservations: { label: "Reservasi", color: "#60a5fa" },
} satisfies ChartConfig

/* ================= PAGE ================= */
export default function Page() {
  const [report, setReport] = useState<Report | null>(null)
  const [isLoadingReport, setLoadingReport] = useState(true)

  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? ""
  const [chartIncomeData, setChartIncomeData] = useState<number[]>([])
  const [chartReservationData, setChartReservationData] = useState<number[]>([])

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await api.get("/web/report")
        const data: Report = res.data.data

        setReport(data)
        setChartIncomeData(data.chart_income ?? [])
        setChartReservationData(data.chart_reservations ?? [])
      } catch (err) {
        console.error(err)
        toast.error("Gagal memuat Report")
        setReport(null)
      } finally {
        setLoadingReport(false)
      }
    }

    fetchReport()
  }, [])

  const chartData = useMemo(() => {
    return MONTHS.map((month, i) => ({
      month,
      income: chartIncomeData[i] ?? 0,
      reservations: chartReservationData[i] ?? 0,
    }))
  }, [chartIncomeData, chartReservationData])

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value)

  /* ================= RENDER ================= */
  return (
    <>
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row w-full max-w-6xl mx-auto gap-4 pt-10">
        <div className="relative flex-[2] h-[450px] rounded-3xl overflow-hidden group">
          <img
            src="https://picsum.photos/id/1040/800/600"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition"
            alt="Villa"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />

          <div className="relative h-full flex items-end p-6 text-white">
            <div className="bg-black/30 backdrop-blur-lg border rounded-2xl p-6 w-full">
              <h2 className="text-3xl font-bold">Selamat Datang, Admin!</h2>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <Stat icon={<GiTakeMyMoney />} label="Income">
                  {isLoadingReport ? <Skeleton className="h-4 w-16" /> : `Rp ${report?.monthly_income ?? 0}`}
                </Stat>
                <Stat icon={<SlGraph />} label="Occupancy">
                  {isLoadingReport ? <Skeleton className="h-4 w-16" /> : `${report?.monthly_occupancy ?? 0}%`}
                </Stat>
                <Stat icon={<MdPeople />} label="New Guest">
                  {isLoadingReport ? <Skeleton className="h-4 w-16" /> : report?.upcoming_guests ?? 0}
                </Stat>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CHART ================= */}
      {isLoadingReport ? (
        <LoadingChart />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl mx-auto pt-8">
          <ChartCard title="Total Pendapatan" desc="Januari - Desember">
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false}
                tickFormatter={(v) => `Rp ${(v / 1_000_000).toFixed(1)}jt`}
              />
              <ChartTooltip content={<ChartTooltipContent formatter={(v) => formatRupiah(Number(v))} />} />
              <Bar dataKey="income" fill="var(--color-income)" radius={[4,4,0,0]} />
            </BarChart>
          </ChartCard>

          <ChartCard title="Frekuensi Booking" desc="Jumlah tamu check-in per bulan">
            <LineChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} allowDecimals={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="reservations" stroke="var(--color-reservations)" strokeWidth={2} />
            </LineChart>
          </ChartCard>
        </div>
      )}

      {/* ================= ROOMS ================= */}
      <div className="max-w-6xl mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoadingReport
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : report?.rooms?.map((room, i) => (
                <div
                  key={room.id ?? `${room.name}-${i}`}
                  className="relative rounded-2xl overflow-hidden group shadow-md hover:scale-105 transition"
                >
                  <div className="relative h-[300px]">
                    <Image
                      src="https://bali-home-immo.com/images/properties/2-bedroom-ricefield-view-villa-for-rental-in-bali-pererenan-rf2486U2mjJvdnMG4M5ZPpNcLX1696323369.jpg"
                      alt={room.roomtype.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  <span className={`absolute top-4 right-4 px-3 py-1 text-xs rounded-full ${
                    room.is_occupied ? "bg-blue-100 text-blue-800" : "bg-red-100 text-red-800"
                  }`}>
                    {room.is_occupied ? "Ditempati" : "Kosong"}
                  </span>

                  <div className="absolute bottom-0 p-4 text-white">
                    <h3 className="text-xl font-bold">Villa {room.name}</h3>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </>
  )
}

/* ================= SMALL COMPONENTS ================= */
function Stat({ icon, label, children }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-white/20 p-2 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-white/80">{label}</p>
        <p className="font-semibold">{children}</p>
      </div>
    </div>
  )
}

function LoadingChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl mx-auto pt-8">
      {[1, 2].map((i) => (
        <div key={i} className="border rounded-xl p-6 space-y-4">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-[200px]" />
        </div>
      ))}
    </div>
  )
}

function ChartCard({ title, desc, children }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{desc}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>{children}</ChartContainer>
      </CardContent>
    </Card>
  )
}
