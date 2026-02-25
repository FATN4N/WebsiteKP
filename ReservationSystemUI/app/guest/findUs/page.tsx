import MapCard from "@/app/guest/components/mapCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Page() {
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 md:pt-5">
      
      {/* === LEFT CONTENT === */}
      <div className="text-neutral-200">
        
        {/* Desktop */}
        <div className="hidden md:block">
          <h1 className="md:text-lg lg:text-xl text-gold">(03)</h1>
          <h1 className="md:text-xl lg:text-4xl mb-2">
            Our <strong>Location.</strong>
          </h1>
          <p className="md:text-lg max-w-4/5 leading-relaxed text-neutral-300">
            Temukan kami dengan <strong>mudah</strong>, berlokasi{" "}
            <strong>strategis</strong> di kawasan tempat wisata dieng.
          </p>
        </div>

        {/* Mobile */}
        <div className="md:hidden p-1">
          <h1 className="text-lg text-gold">(03)</h1>
          <h1 className="text-2xl">
            Our <strong>Location.</strong>
          </h1>
        </div>

        {/* === ACCORDION === */}
        <Accordion
          type="single"
          collapsible
          className="w-full mt-10"
          defaultValue="item-1"
        >
          <AccordionItem value="item-1">
            <AccordionTrigger>Alamat</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4">
              <p>
                <strong className="text-gold">Dwarawati Homestay</strong>
                <br />
                Kalilembu, Dieng wetan, Kec. Kejajar,
                <br />
                Kab. Banjarnegara, Jawa Tengah 53456
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>Kontak</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4">
              <p>
                Jangan ragu untuk menghubungi kami:
                <br />
                WhatsApp: <strong>+62 895 7597 0270</strong>
                <br />
                Email: <strong>fatnanali12345@gmail.com</strong>
              </p>
              <p>
                Ikuti media sosial kami untuk update terbaru.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>Panduan Menuju Lokasi</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4">
              <p>
                Dwarawati Homestay berada di dekat titik 0 Dieng.
                Jika menggunakan GPS, lokasi kami berada didekat homestay yudistira, 
				masuk gang sonic chiken dieng.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger>Informasi Parkir</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4">
              <p>
                Tersedia area parkir luas dan aman untuk kendaraan roda
                dua maupun roda empat. Akses parkir berada di bagian
                depan homestay.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* === MAP === */}
      <div className="lg:p-5">
        <MapCard />
      </div>
    </div>
  );
}
