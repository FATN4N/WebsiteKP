"use client"

import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import api from "@/lib/api"

import { GiTakeMyMoney } from "react-icons/gi"
import { MdPeople } from "react-icons/md"
import { SlGraph } from "react-icons/sl"

import { Skeleton } from "@/components/ui/skeleton"
import { SkeletonCard } from "../../components/skeletonCard"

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

/* =======================
   TYPES
======================= */
type Room = {
  name: string
  is_occupied: boolean
  current_month_income: number
  current_month_bookings: number
  next_checkin: string
  roomtype: {
    name: string
    media_path: string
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

/* =======================
   CONSTANTS
======================= */
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
]

const chartConfig = {
  income: {
    label: "Pendapatan",
    color: "#2563eb",
  },
  reservations: {
    label: "Reservasi",
    color: "#60a5fa",
  },
} satisfies ChartConfig

/* =======================
   PAGE
======================= */
export default function Page() {
  const [report, setReport] = useState<Report | null>(null)
  const [isLoadingReport, setLoadingReport] = useState(true)
  const [chartIncomeData, setChartIncomeData] = useState<number[]>([])
  const [chartReservationData, setChartReservationData] = useState<number[]>([])

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await api.get("/web/report")
        const data: Report = response.data.data

        setReport(data)
        setChartIncomeData(data.chart_income ?? [])
        setChartReservationData(data.chart_reservations ?? [])
      } catch (error) {
        console.error("Gagal memuat Report", error)
        toast.error("Gagal memuat Report")
        setReport(null)
      } finally {
        setLoadingReport(false)
      }
    }

    fetchReport()
  }, [])

  const chartData = useMemo(() => {
    return MONTHS.map((month, index) => ({
      month,
      income: chartIncomeData[index] ?? 0,
      reservations: chartReservationData[index] ?? 0,
    }))
  }, [chartIncomeData, chartReservationData])

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value)

  /* =======================
     RENDER
  ======================= */
  return (
    <>
      {/* ================= HERO ================= */}
      <div className="flex flex-col lg:flex-row w-full max-w-6xl mx-auto gap-4 pt-10">
        <div className="group relative flex-[2] hover:flex-[3] h-[450px] rounded-3xl overflow-hidden transition-all">
          <img
            src="https://picsum.photos/id/1040/800/600"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform"
            alt="Villa"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />

          <div className="relative flex flex-col justify-end h-full p-6 text-white">
            <div className="p-6 rounded-2xl bg-black/30 backdrop-blur-lg border">
              <h2 className="text-3xl font-bold">Selamat Datang, Admin!</h2>
              <p className="mt-2 text-white/80">
                Berikut adalah performa villa Anda bulan ini.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {/* Income */}
                <InfoItem
                  icon={<GiTakeMyMoney />}
                  label="Income"
                  loading={isLoadingReport}
                  value={`Rp ${report?.monthly_income ?? 0}`}
                />

                {/* Occupancy */}
                <InfoItem
                  icon={<SlGraph />}
                  label="Occupancy"
                  loading={isLoadingReport}
                  value={`${report?.monthly_occupancy ?? 0} %`}
                />

                {/* Guest */}
                <InfoItem
                  icon={<MdPeople />}
                  label="New Guest"
                  loading={isLoadingReport}
                  value={report?.upcoming_guests ?? 0}
                />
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
          {/* Income */}
          <ChartCard title="Total Pendapatan" desc="Januari - Desember">
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `Rp ${(v / 1_000_000).toFixed(1)}jt`}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(v) => formatRupiah(Number(v))}
                  />
                }
              />
              <Bar
                dataKey="income"
                fill="var(--color-income)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartCard>

          {/* Reservation */}
          <ChartCard
            title="Frekuensi Booking"
            desc="Jumlah check-in per bulan"
          >
            <LineChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} allowDecimals={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="reservations"
                stroke="var(--color-reservations)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ChartCard>
        </div>
      )}

      {/* ================= ROOMS ================= */}
      <div className="w-full max-w-6xl mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoadingReport
            ? Array.from({ length: 3 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))
            : report?.rooms?.map((room) => (
                <div
                  key={room.name}
                  className="relative group rounded-2xl overflow-hidden shadow-md hover:scale-105 transition-all"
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

                  <span
                    className={`absolute top-4 right-4 px-3 py-1 text-xs rounded-full ${
                      room.is_occupied
                        ? "bg-blue-100 text-blue-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {room.is_occupied ? "Ditempati" : "Kosong"}
                  </span>

                  <div className="absolute bottom-0 p-4 text-white w-full">
                    <h3 className="text-xl font-bold">
                      Villa {room.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm mt-3">
                      <div>
                        <p className="text-white/70">Pendapatan</p>
                        <p className="font-semibold">
                          Rp {room.current_month_income}
                        </p>
                      </div>
                      <div>
                        <p className="text-white/70">Booking</p>
                        <p className="font-semibold">
                          {room.current_month_bookings}
                        </p>
                      </div>
                      <div>
                        <p className="text-white/70">Check-in</p>
                        <p className="font-semibold">{room.next_checkin}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </>
  )
}

/* =======================
   SMALL COMPONENTS
======================= */
function InfoItem({
  icon,
  label,
  value,
  loading,
}: {
  icon: React.ReactNode
  label: string
  value: any
  loading: boolean
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-white/20 p-2 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-white/80">{label}</p>
        {loading ? (
          <Skeleton className="h-4 w-[60px]" />
        ) : (
          <p className="text-lg font-semibold">{value}</p>
        )}
      </div>
    </div>
  )
}

function LoadingChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl mx-auto pt-8">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="rounded-xl border bg-card p-6 space-y-4"
        >
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-[200px] w-full" />
        </div>
      ))}
    </div>
  )
}

function ChartCard({
  title,
  desc,
  children,
}: {
  title: string
  desc: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{desc}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px]">
          {children}
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
