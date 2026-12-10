
"use client";

import { useState } from "react";

const experiences = [
  { id: "hands-on-farming", n: "01", icon: "🌾", name: "Hands-on Farming", desc: "Discover traditional farming methods and learn about rural agriculture in Rajanganaya." },
  { id: "food-and-culture", n: "02", icon: "🍲", name: "Food & Culture", desc: "Taste traditional village food and discover our cultural heritage.", img: "photo-1547592180-85f173990554" },
  { id: "stays-and-trails", n: "03", icon: "🏡", name: "Stays & Trails", desc: "Relax in nature and explore beautiful countryside trails.", img: "photo-1449158743715-0a90ebb6d2d8" },
  { id: "cable-car", n: "04", icon: "🚡", name: "Cable Car", desc: "Discover breathtaking views and unforgettable adventures.", img: "photo-1473448912268-2022ce9509d8" },
  { id: "fish-therapy", n: "05", icon: "🐟", name: "Fish Therapy", desc: "Enjoy a relaxing wellness experience surrounded by nature.", img: "photo-1540555700478-4be289fbecef" },
  { id: "royal-courtyard", n: "06", icon: "👑", name: "Royal Courtyard", desc: "Experience traditional elegance and cultural architecture.", img: "photo-1600210492486-724fe5c67fb0" },
  { id: "yoga-and-ayurveda", n: "07", icon: "🧘", name: "Yoga & Ayurveda", desc: "Reconnect your mind and body through wellness experiences.", img: "photo-1544367567-0f2fcb009e0b" },
  { id: "kayaking-boats", n: "08", icon: "🚣", name: "Kayaking Boats", desc: "Explore peaceful waters and enjoy exciting kayaking adventures.", img: "photo-1504851149312-7a075b496cc7" },
  { id: "night-camps", n: "09", icon: "⛺", name: "Night Camps", desc: "Spend magical nights under the stars in beautiful surroundings.", img: "photo-1478131143081-80f7f84ca84d" },
  { id: "yaga-and-festivals", n: "10", icon: "🎉", name: "Yaga & Festivals", desc: "Celebrate traditional events, village culture and local festivals.", img: "photo-1514525253161-7a46d19cd819" },
  { id: "natural-water-pools", n: "11", icon: "💦", name: "Natural Water Pools", desc: "Discover refreshing natural water experiences close to nature.", img: "photo-1439066615861-d1af74d74000" },
];

export default function Home() {
  const [menu, setMenu] = useState(false);

  return (
    <main className="min-h-screen bg-[#faf9f3] text-[#193b2b]">

      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full bg-[#102d21]/95 text-white shadow-lg backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-bold tracking-[3px]">
            RAJANGANAYA<span className="text-[#d7b875]">.</span>
            <span className="block text-[9px] tracking-[6px] text-[#d7b875]">TOURISM</span>
          </a>

          <button onClick={() => setMenu(!menu)} className="text-2xl md:hidden">
            ☰
          </button>

          <nav className={`${menu ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 bg-[#102d21] p-6 md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0`}>
            {[
              ["Home", "#home"],
              ["Our Story", "#story"],
              ["Experiences", "#experiences"],
              ["Gallery", "#gallery"],
              ["Location", "#location"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (
              <a key={name} href={link} onClick={() => setMenu(false)}
                className="text-sm transition hover:text-[#d7b875]">
                {name}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenu(false)}
              className="rounded-full bg-[#d7b875] px-6 py-3 text-center text-sm font-bold text-[#193b2b] hover:bg-white">
              Plan Your Visit ↗
            </a>
          </nav>
        </div>
      </header>

      
      {/* CINEMATIC VIDEO HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102b21] text-center text-white"
      >
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/videos/rajanganaya-hero.mp4"
            type="video/mp4"
          />
        </video>

        {/* Cinematic Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-[#102b21]/40 to-[#102b21]/70" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-20 raj-fade-up">
         <p className="mb-8 text-xs font-bold uppercase tracking-[6px] text-[#e5ca91]">
  Discover the Beauty of Sri Lanka
</p>

          <h1 className="font-serif text-6xl font-semibold leading-tight md:text-8xl">
  Rajanganaya
  <br />
  <span className="italic text-[#e5ca91]">
    Tourism
  </span>
</h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/90 md:text-xl">
  Discover Nature. Experience Culture. Feel the Village.
  <br />
  Explore our vision for authentic agro-tourism and rural experiences
  in Rajanganaya, Sri Lanka.
</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#experiences"
              className="rounded-full bg-[#d7b875] px-9 py-4 font-bold text-[#193b2b] transition hover:scale-105"
            >
              Explore Planned Experiences ↗
            </a>

            <a
              href="#story"
              className="rounded-full border border-white px-9 py-4 transition hover:bg-white hover:text-[#193b2b]"
            >
              Discover Our Story
            </a>
          </div>

          <p className="mt-20 text-xs tracking-[5px] text-white/75">
  AGRO-TOURISM · NATURE · SRI LANKAN CULTURE
</p>
        </div>
      </section>


      {/* STORY */}
      <section id="story" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[5px] text-[#a17d3d]">
            Discover our destination
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
  Discover
  <span className="block italic text-[#a17d3d]">
    Rajanganaya, Sri Lanka
  </span>
</h2>
         <p className="mt-8 leading-8 text-gray-600">
  Rajanganaya, Sri Lanka, is a beautiful destination with rich
  agricultural landscapes, natural beauty and traditional village
  culture. Our vision is to develop meaningful agro-tourism experiences
  that connect visitors with rural life, nature and local traditions.
</p>
          <p className="mt-4 leading-8 text-gray-600">
  From traditional farming and authentic Sri Lankan food to nature,
  outdoor adventures and peaceful countryside stays, Rajanganaya
  offers the inspiration for a unique rural tourism destination.
</p>
          <a href="#experiences" className="mt-8 inline-block border-b-2 border-[#a17d3d] pb-2 font-bold">
            Discover Our Experiences ↗
          </a>
        </div>

        <div className="overflow-hidden rounded-[30px]">
          <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1000"
            alt="Green countryside landscape representing rural tourism in Rajanganaya, Sri Lanka"
            className="h-[450px] w-full object-cover transition duration-700 hover:scale-105" />
        </div>
      </section>

      {/* RAJANGANAYA LOCATION MAP */}
      <section id="location" className="bg-[#102b21] px-6 py-24 text-white md:px-12">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center raj-fade-up">
            <p className="mb-5 text-xs font-bold uppercase tracking-[5px] text-[#d7b875]">
              Find Your Destination
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Discover Our
              <span className="block italic text-[#d7b875]">
                Location
              </span>
            </h2>

           <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
  Explore Rajanganaya Lake in Sri Lanka and discover the natural
  beauty of the surrounding countryside. We aim to create future
  agro-tourism experiences inspired by this beautiful destination.
</p>
          </div>

          <div className="grid gap-8 overflow-hidden rounded-3xl bg-[#193b2b] p-4 md:grid-cols-[1.5fr_1fr] md:p-6">

            <div className="min-h-[350px] overflow-hidden rounded-2xl md:min-h-[450px]">
              <iframe
                title="Rajanganaya Lake Location Map"
                src="https://www.google.com/maps?q=Rajanganaya+Lake+Sri+Lanka&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col justify-center px-4 py-8 md:px-8">
              <p className="text-xs font-bold uppercase tracking-[4px] text-[#d7b875]">
                Our Main Destination
              </p>

              <h3 className="mt-5 font-serif text-3xl md:text-4xl">
                Rajanganaya Lake
              </h3>

              <p className="mt-5 leading-8 text-white/70">
                Discover the peaceful beauty of Rajanganaya Lake,
                surrounded by the natural landscapes of Sri Lanka.
                Your journey into nature, culture and adventure begins here.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Rajanganaya+Lake+Sri+Lanka"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center rounded-full bg-[#d7b875] px-8 py-4 font-bold text-[#193b2b] transition hover:scale-105"
              >
                Get Directions ↗
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* EXPERIENCES */}
      <section id="experiences" className="bg-[#edf0e8] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[5px] text-[#a17d3d]">
              Explore the extraordinary
            </p>
            <h2 className="mt-5 font-serif text-5xl md:text-6xl">
              Our Experiences
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
              Discover eleven unique experiences that bring you closer to
              nature, culture and adventure.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item) => (
              <article key={item.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/${item.img}?w=900&q=85`}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-[#102d21]/90 px-4 py-2 text-xs text-white">
                    EXPERIENCE {item.n}
                  </span>
                </div>

                <div className="p-7">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-4 font-serif text-2xl">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.desc}
                  </p>
                  <a href={`/experiences/${item.id}`}
                    className="mt-6 inline-block text-sm font-bold text-[#987438] transition hover:translate-x-2">
                    Discover More ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-6 py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-bold uppercase tracking-[5px] text-[#a17d3d]">
            Moments in nature
          </p>
          <h2 className="mt-5 font-serif text-4xl md:text-6xl">
            The Beauty of Rajanganaya
          </h2>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              "photo-1500382017468-9049fed747ef",
              "photo-1473448912268-2022ce9509d8",
              "photo-1439066615861-d1af74d74000",
              "photo-1478131143081-80f7f84ca84d",
            ].map((photo, i) => (
              <div key={photo} className="overflow-hidden rounded-2xl">
                <img src={`https://images.unsplash.com/${photo}?w=800&q=85`}
                  alt="Nature gallery"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#102d21] px-6 py-28 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[5px] text-[#d7b875]">
          Your journey starts here
        </p>
        <h2 className="mt-6 font-serif text-4xl md:text-6xl">
          Come. Explore. Experience.
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/70">
          Discover the authentic beauty of Rajanganaya.
          Your unforgettable village experience is waiting.
        </p>
        <a href="mailto:hello@rajanganayatourism.com"
          className="mt-10 inline-block rounded-full bg-[#d7b875] px-10 py-4 font-bold text-[#193b2b] transition hover:scale-105">
          Contact Us ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#091d15] px-6 py-10 text-center text-white/60">
        <h3 className="font-bold tracking-[5px] text-[#d7b875]">
          RAJANGANAYA TOURISM
        </h3>
        <p className="mt-4 text-sm">
          Discover Nature. Experience Culture. Feel the Village.
        </p>
        <p className="mt-6 text-xs">
          © 2026 Rajanganaya Tourism. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
