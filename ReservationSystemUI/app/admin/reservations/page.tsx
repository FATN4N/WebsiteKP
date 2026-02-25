import { Suspense } from "react"
import ReservationsTable from "./reservationsTable"
import TableSkeleton from "../../components/tableSkeleton"
import AttentionComponent from "@/app/components/attentioncomponent"
import BookingCard from "../components/bookingCard"

export default async function Page() {

  return (
  <div className="container max-w-6xl mx-auto pb-20">
    <h1 className="py-5 text-2xl">Reservations</h1>
    <Suspense fallback={<TableSkeleton />}>
            <ReservationsTable/>
    </Suspense>
    
        {/* === FLOATING BOOKING === */}
        <div className="fixed bottom-10 right-7 z-50">
          <AttentionComponent>
            <div className="bg-neutral-900 border border-amber-700/40 rounded-full p-1 hover:bg-amber-400/10 transition">
              <BookingCard content={"Add Reservation"} className="bg-gray-900 text-rose-600 px-8 py-6 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-gray-200"></BookingCard>
            </div>
          </AttentionComponent>
        </div>
  </div>
  )
}