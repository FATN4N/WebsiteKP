import BookingCard from "../components/bookingCard";

export default function Page() {
  return (
    <section className="min-h-screen bg-neutral-950 flex items-center">
      <div className="
        bg-neutral-900
        rounded-4xl
        w-full
        flex flex-col md:flex-row
        items-center
        justify-center
        mx-auto
        overflow-hidden
        border border-neutral-800
      ">

        {/* === LEFT CONTENT === */}
        <div className="w-full md:w-1/2 p-10 lg:p-16 transition-all duration-500 ease-in-out">
          <h2 className="
            text-sm
            font-semibold
            tracking-widest
            uppercase
            text-amber-400
          ">
            Dwarawati Homestay
          </h2>

          <p className="
            mt-3
            font-heading
            text-2xl lg:text-4xl
            text-neutral-100
          ">
            Elegance in Every Room
          </p>

          <p className="
            mt-4
            max-w-xl
            text-sm lg:text-lg
            text-neutral-400
            leading-relaxed
          ">
            Discover a sanctuary of comfort and refined design. Each room is
            thoughtfully crafted to provide warmth, tranquility, and a truly
            memorable stay.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <button className="
              px-6 py-3 rounded-full
              border border-amber-400/40
              text-amber-400
              hover:bg-amber-400
              hover:text-neutral-950
              transition-all duration-300
            ">
              Book Now
            </button>

            <div className="
              bg-neutral-900
              border border-neutral-800
              rounded-full
              p-3
              hover:bg-amber-400/10
              transition
            ">
              <BookingCard />
            </div>
          </div>
        </div>

        {/* === RIGHT IMAGE / CAROUSEL === */}
        <div className="w-full md:w-1/2 h-full p-4 relative transition-all duration-500 ease-in-out">
          <div className="
            relative
            overflow-hidden
            h-full
            rounded-3xl
            border border-neutral-800
          ">
            <div
              id="image-carousel"
              className="flex h-full transition-transform duration-500 ease-in-out"
            >
              {[
                {
                  src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
                  title: "Elegance in Every Room",
                  desc: "Luxury and comfort blended to perfection for a calm and exclusive stay.",
                },
                {
                  src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop",
                  title: "Modern Living Spaces",
                  desc: "Designed with warmth and simplicity, perfect for rest and relaxation.",
                },
                {
                  src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
                  title: "Ultimate Comfort",
                  desc: "From premium bedding to serene views, every detail matters.",
                },
              ].map((img, i) => (
                <div key={i} className="w-full h-full flex-shrink-0">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* === DOT INDICATOR === */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                className="
                  w-3 h-3 rounded-full
                  bg-amber-400/40
                  hover:bg-amber-400
                  transition
                "
              />
            ))}
          </div>

          {/* === NAV BUTTON === */}
          <button className="
            absolute top-1/2 left-5 -translate-y-1/2
            bg-neutral-900/70
            text-amber-400
            p-2 rounded-full
            hover:bg-amber-400
            hover:text-neutral-950
            transition
          ">
            &#10094;
          </button>

          <button className="
            absolute top-1/2 right-5 -translate-y-1/2
            bg-neutral-900/70
            text-amber-400
            p-2 rounded-full
            hover:bg-amber-400
            hover:text-neutral-950
            transition
          ">
            &#10095;
          </button>
        </div>
      </div>
    </section>
  );
}
