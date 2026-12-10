
"use client";

import { useState } from "react";

const experiences = [
  {
    id: "hands-on-farming",
    n: "01",
    icon: "🌾",
    name: "Hands-on Farming",
    desc: "Discover traditional farming methods and learn about rural agriculture in Rajanganaya.",
    img: "photo-1500382017468-9049fed747ef",
    tag: "Rural Heritage",
  },
  {
    id: "food-and-culture",
    n: "02",
    icon: "🍲",
    name: "Food & Culture",
    desc: "Taste traditional village food and discover our cultural heritage.",
    img: "photo-1547592180-85f173990554",
    tag: "Local Flavours",
  },
  {
    id: "stays-and-trails",
    n: "03",
    icon: "🏡",
    name: "Stays & Trails",
    desc: "Relax in nature and explore beautiful countryside trails.",
    img: "photo-1449158743715-0a90ebb6d2d8",
    tag: "Nature Escape",
  },
  {
    id: "cable-car",
    n: "04",
    icon: "🚡",
    name: "Cable Car",
    desc: "Discover breathtaking views and unforgettable adventures.",
    img: "photo-1473448912268-2022ce9509d8",
    tag: "Adventure",
  },
  {
    id: "fish-therapy",
    n: "05",
    icon: "🐟",
    name: "Fish Therapy",
    desc: "Enjoy a relaxing wellness experience surrounded by nature.",
    img: "photo-1540555700478-4be289fbecef",
    tag: "Wellness",
  },
  {
    id: "royal-courtyard",
    n: "06",
    icon: "👑",
    name: "Royal Courtyard",
    desc: "Experience traditional elegance and cultural architecture.",
    img: "photo-1600210492486-724fe5c67fb0",
    tag: "Traditional Elegance",
  },
  {
    id: "yoga-and-ayurveda",
    n: "07",
    icon: "🧘",
    name: "Yoga & Ayurveda",
    desc: "Reconnect your mind and body through wellness experiences.",
    img: "photo-1544367567-0f2fcb009e0b",
    tag: "Mind & Body",
  },
  {
    id: "kayaking-boats",
    n: "08",
    icon: "🚣",
    name: "Kayaking Boats",
    desc: "Explore peaceful waters and enjoy exciting kayaking adventures.",
    img: "photo-1504851149312-7a075b496cc7",
    tag: "Water Adventure",
  },
  {
    id: "night-camps",
    n: "09",
    icon: "⛺",
    name: "Night Camps",
    desc: "Spend magical nights under the stars in beautiful surroundings.",
    img: "photo-1478131143081-80f7f84ca84d",
    tag: "Under the Stars",
  },
  {
    id: "yaga-and-festivals",
    n: "10",
    icon: "🎉",
    name: "Yaga & Festivals",
    desc: "Celebrate traditional events, village culture and local festivals.",
    img: "photo-1514525253161-7a46d19cd819",
    tag: "Village Culture",
  },
  {
    id: "natural-water-pools",
    n: "11",
    icon: "💦",
    name: "Natural Water Pools",
    desc: "Discover refreshing natural water experiences close to nature.",
    img: "photo-1439066615861-d1af74d74000",
    tag: "Natural Beauty",
  },
];

const gallery = [
  {
    img: "photo-1500382017468-9049fed747ef",
    alt: "Beautiful green countryside",
    size: "md:col-span-2 md:row-span-2",
  },
  {
    img: "photo-1473448912268-2022ce9509d8",
    alt: "Peaceful forest landscape",
    size: "",
  },
  {
    img: "photo-1439066615861-d1af74d74000",
    alt: "Beautiful lake surrounded by nature",
    size: "",
  },
  {
    img: "photo-1478131143081-80f7f84ca84d",
    alt: "Outdoor camping in nature",
    size: "md:col-span-2",
  },
];


const navLinks = [
  ["Home", "#home", "මුල් පිටුව"],
  ["Our Story", "#story", "අපේ කතාව"],
  ["Experiences", "#experiences", "අත්දැකීම්"],
  ["Gallery", "#gallery", "ඡායාරූප"],
  ["Location", "#location", "ස්ථානය"],
  ["Contact", "#contact", "සම්බන්ධ වන්න"],
];



export default function Home() {
  const [menu, setMenu] = useState(false);
  const [language, setLanguage] = useState<"en" | "si">("en");


  return (
    <main className="min-h-screen scroll-smooth bg-[#faf9f3] text-[#193b2b]">

      {/* NAVIGATION */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#102d21]/90 text-white shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

          <a href="#home" className="group leading-none">
            <span className="text-lg font-bold tracking-[3px]">
              RAJANGANAYA<span className="text-[#d7b875]">.</span>
            </span>
            <span className="mt-2 block text-[9px] tracking-[7px] text-[#d7b875]">
              TOURISM
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menu}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-2xl transition hover:border-[#d7b875] hover:text-[#d7b875] md:hidden"
          >
            {menu ? "×" : "☰"}
          </button>

          <nav
            className={`${
              menu ? "flex" : "hidden"
            } absolute left-0 top-full w-full flex-col gap-6 border-t border-white/10 bg-[#102d21] px-7 py-8 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          >
            
            {navLinks.map(([name, link, sinhala]) => (
              <a
                key={link}
                href={link}
                onClick={() => setMenu(false)}
                className="text-sm tracking-wide text-white/85 transition hover:text-[#d7b875]"
              >
                {language === "en" ? name : sinhala}
              </a>
            ))}

            <div className="flex items-center justify-center gap-2 border-t border-white/15 pt-5 md:border-l md:border-t-0 md:pl-5 md:pt-0">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-full px-3 py-2 text-xs font-bold transition ${
                  language === "en"
                    ? "bg-[#d7b875] text-[#193b2b]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                EN
              </button>

            </div>

            <a
              href="#contact"
              onClick={() => setMenu(false)}
              className="rounded-full bg-[#d7b875] px-6 py-3 text-center text-sm font-bold text-[#193b2b] transition hover:bg-white"
            >
              {language === "en" ? "Plan Your Visit ↗" : "ඔබේ සංචාරය සැලසුම් කරන්න ↗"}
            </a>
          </nav>

        </div>
      </header>

      {/* CINEMATIC HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102b21] text-center text-white"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=85"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/videos/rajanganaya-hero.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#102b21]/40 to-[#102b21]/80" />

        <div className="absolute inset-0 bg-black/10" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24">
          <p className="mb-8 text-[10px] font-bold uppercase tracking-[6px] text-[#e5ca91] md:text-xs">
           {language === "en"
  ? "Discover the Beauty of Sri Lanka"
  : "ශ්‍රී ලංකාවේ සුන්දරත්වය අත්විඳින්න"}
          </p>

          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#d7b875]/70" />
            <span className="text-[10px] tracking-[5px] text-white/70">
              {language === "en" ? "NATURE · CULTURE · HERITAGE" : "සොබාදහම · සංස්කෘතිය · උරුමය"}
            </span>
            <span className="h-px w-12 bg-[#d7b875]/70" />
          </div>

          <h1 className="font-serif text-6xl font-medium leading-[1.05] tracking-tight md:text-8xl lg:text-9xl">
            Rajanganaya
            <span className="mt-2 block italic text-[#e5ca91]">
              Tourism
            </span>
          </h1>

          <p className="mx-auto mt-9 max-w-2xl text-sm leading-8 text-white/85 md:text-lg">
            {language === "en"
  ? "Discover Nature. Experience Culture. Feel the Village."
  : "සොබාදහම සොයා යන්න. සංස්කෘතිය අත්විඳින්න. ගැමි ජීවිතය විඳගන්න."}
            <br />
            {language === "en"
  ? "Explore our vision for authentic agro-tourism and rural experiences in Rajanganaya, Sri Lanka."
  : "ශ්‍රී ලංකාවේ රාජාංගණයේ සැබෑ ගොවි සංචාරක අත්දැකීම් සහ ගැමි ජීවන රටාව පිළිබඳ අපගේ දැක්ම සොයා බලන්න."}
          </p>

          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <a
              href="#experiences"
              className="rounded-full bg-[#d7b875] px-8 py-4 text-sm font-bold text-[#193b2b] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white md:px-10"
            >
              {language === "en" ? "Explore Planned Experiences ↗" : "සැලසුම් කළ අත්දැකීම් බලන්න ↗"}
            </a>

            
            <a
              href="#story"
              className="rounded-full border border-white/60 px-8 py-4 text-sm font-medium text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#193b2b] md:px-10"
            >
              {language === "en" ? "Discover Our Story" : "අපේ කතාව දැනගන්න"}
            </a>
          </div>

          
<p className="mx-auto mt-16 flex w-full max-w-[280px] flex-col items-center gap-10 text-center text-[10px] font-medium leading-8 tracking-[1px] text-white/70 sm:mt-20 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3 sm:text-xs sm:leading-normal sm:tracking-[3px]">
  <span>AGRO-TOURISM</span>
  <span className="hidden sm:inline">·</span>
  <span>NATURE</span>
  <span className="hidden sm:inline">·</span>
  <span>SRI LANKAN CULTURE</span>
</p>

        </div>

        <a
          href="#story"
          aria-label="Scroll to discover our story"
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[9px] tracking-[4px] text-white/60 transition hover:text-[#e5ca91]"
        >
          {language === "en" ? "Scroll to Discover" : "තවත් විස්තර දැනගැනීමට පහළට යන්න"}
          <span className="h-10 w-px bg-[#d7b875]/70" />
        </a>
      </section>


      {/* STORY */}
      <section
        id="story"
        className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:gap-20 md:py-32 lg:px-10"
      >
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#a17d3d]">
            Discover Our Destination
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">
            A Place to
            <span className="block italic text-[#a17d3d]">
              Feel Nature.
            </span>
          </h2>

          <div className="my-8 h-px w-20 bg-[#d7b875]" />

          <p className="leading-8 text-gray-600">
            Rajanganaya, Sri Lanka, is a beautiful destination with rich
            agricultural landscapes, natural beauty and traditional
            village culture. Our vision is to develop meaningful
            agro-tourism experiences that connect visitors with rural
            life, nature and local traditions.
          </p>

          <p className="mt-5 leading-8 text-gray-600">
            From traditional farming and authentic Sri Lankan food to
            nature, outdoor adventures and peaceful countryside stays,
            Rajanganaya offers the inspiration for a unique rural
            tourism destination.
          </p>

          <a
            href="#experiences"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#a17d3d] pb-3 text-sm font-bold tracking-wide transition hover:gap-5"
          >
            Discover Our Experiences <span>↗</span>
          </a>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#193b2b]/10 pt-8">
            <div>
              <p className="font-serif text-3xl text-[#a17d3d]">Nature</p>
              <p className="mt-2 text-xs tracking-wider text-gray-500">
                BEAUTIFUL LANDSCAPES
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#a17d3d]">Culture</p>
              <p className="mt-2 text-xs tracking-wider text-gray-500">
                VILLAGE HERITAGE
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-[30px] border border-[#d7b875]/60 md:-right-6 md:-top-6" />

          <div className="relative overflow-hidden rounded-[25px] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&q=90"
              alt="Green countryside landscape representing rural tourism in Rajanganaya, Sri Lanka"
              className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 md:h-[580px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102d21]/40 to-transparent" />
          </div>

          <div className="absolute -bottom-7 left-5 rounded-2xl bg-[#102d21] px-7 py-5 text-white shadow-xl md:-left-8">
            <p className="font-serif text-xl italic text-[#e5ca91]">
              Discover the extraordinary.
            </p>
            <p className="mt-2 text-[9px] tracking-[3px] text-white/60">
              RAJANGANAYA · SRI LANKA
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION STRIP */}
      <section className="bg-[#e9e8dc] px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 text-center md:grid-cols-3 md:gap-12">
          <div>
            <span className="text-3xl">🌿</span>
            <h3 className="mt-4 font-serif text-2xl">Nature</h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Inspired by the peaceful beauty of the countryside.
            </p>
          </div>

          <div className="border-y border-[#193b2b]/10 py-8 md:border-x md:border-y-0 md:px-8 md:py-0">
            <span className="text-3xl">🏡</span>
            <h3 className="mt-4 font-serif text-2xl">Village Life</h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Celebrating traditional rural life and local heritage.
            </p>
          </div>

          <div>
            <span className="text-3xl">✨</span>
            <h3 className="mt-4 font-serif text-2xl">Experiences</h3>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              Imagining meaningful connections with nature and culture.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="bg-[#f1f1e9] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl lg:px-4">
          <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#a17d3d]">
                Explore the Extraordinary
              </p>

              <h2 className="mt-5 font-serif text-4xl md:text-6xl">
                Our Experiences
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-gray-600">
              Discover eleven planned experiences inspired by the
              beauty of nature, traditional culture and the spirit of
              rural life in Rajanganaya.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[20px] border border-[#193b2b]/5 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <a
                  href={`/experiences/${item.id}`}
                  aria-label={`Discover ${item.name}`}
                  className="block"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={`https://images.unsplash.com/${item.img}?w=900&q=85`}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#102d21]/80 px-4 py-2 text-[9px] tracking-[2px] text-white backdrop-blur-md">
                      EXPERIENCE {item.n}
                    </span>

                    <span className="absolute bottom-5 left-5 text-xs tracking-[2px] text-[#f0d9a4]">
                      {item.tag}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{item.icon}</span>
                      <span className="text-xl text-[#a17d3d] transition duration-300 group-hover:translate-x-2">
                        ↗
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl text-[#193b2b]">
                      {item.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {item.desc}
                    </p>

                    <div className="mt-7 border-t border-[#193b2b]/10 pt-5">
                      <span className="text-xs font-bold tracking-wide text-[#987438]">
                        Discover More
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl lg:px-4">
          <div className="mb-14 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#a17d3d]">
              Moments in Nature
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              The Beauty of Rajanganaya
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500">
              A glimpse of the natural beauty and peaceful landscapes
              that inspire our vision.
            </p>
          </div>

          <div className="grid auto-rows-[190px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-4">
            {gallery.map((item, i) => (
              <div
                key={item.img}
                className={`group relative overflow-hidden rounded-2xl ${item.size}`}
              >
                <img
                  src={`https://images.unsplash.com/${item.img}?w=1000&q=85`}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70 transition group-hover:opacity-100" />
                <span className="absolute bottom-5 left-5 text-xs tracking-[3px] text-white">
                  0{i + 1} / RAJANGANAYA
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="bg-[#102b21] px-6 py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#d7b875]">
              Find Your Destination
            </p>

            <h2 className="mt-5 font-serif text-4xl md:text-6xl">
              Discover Our
              <span className="block italic text-[#d7b875]">
                Location
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/65">
              Explore Rajanganaya Lake in Sri Lanka and discover the
              natural beauty of the surrounding countryside. We aim to
              create future agro-tourism experiences inspired by this
              beautiful destination.
            </p>
          </div>

          <div className="grid gap-0 overflow-hidden rounded-[25px] border border-white/10 bg-[#193b2b] md:grid-cols-[1.5fr_1fr]">
            <div className="min-h-[350px] overflow-hidden md:min-h-[480px]">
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

            <div className="flex flex-col justify-center px-8 py-12 md:px-12">
              <p className="text-[10px] font-bold uppercase tracking-[4px] text-[#d7b875]">
                Our Main Destination
              </p>

              <h3 className="mt-6 font-serif text-3xl md:text-4xl">
                Rajanganaya Lake
              </h3>

              <div className="my-7 h-px w-16 bg-[#d7b875]" />

              <p className="text-sm leading-8 text-white/65">
                Discover the peaceful beauty of Rajanganaya Lake,
                surrounded by the natural landscapes of Sri Lanka.
                Your journey into nature, culture and adventure begins
                here.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Rajanganaya+Lake+Sri+Lanka"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex w-fit items-center rounded-full bg-[#d7b875] px-8 py-4 text-sm font-bold text-[#193b2b] transition hover:-translate-y-1 hover:bg-white"
              >
                Get Directions ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative overflow-hidden bg-[#e9e8dc] px-6 py-24 text-center md:py-32">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#d7b875]/40" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-[#d7b875]/40" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#a17d3d]">
            Your Journey Starts Here
          </p>

          <h2 className="mt-7 font-serif text-4xl leading-tight md:text-6xl">
            Come. Explore.
            <span className="block italic text-[#a17d3d]">
              Experience.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-600">
            Discover the authentic beauty of Rajanganaya. Connect with
            us and follow the journey as we shape our vision for a
            unique rural tourism destination.
          </p>

          <a
            href="mailto:hello@rajanganayatourism.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#102d21] px-10 py-4 text-sm font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#d7b875] hover:text-[#193b2b]"
          >
            Contact Us <span>↗</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#091d15] px-6 pb-8 pt-16 text-center text-white/60">
        <a href="#home" className="inline-block">
          <h3 className="font-bold tracking-[5px] text-[#d7b875]">
            RAJANGANAYA TOURISM
          </h3>
          <p className="mt-3 text-[9px] tracking-[5px] text-white/40">
            SRI LANKA
          </p>
        </a>

        <p className="mt-7 font-serif text-lg italic text-white/80">
          Discover Nature. Experience Culture. Feel the Village.
        </p>

        <div className="mx-auto my-8 h-px max-w-xs bg-white/10" />

        <div className="flex flex-wrap justify-center gap-6 text-xs">
          {navLinks.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="transition hover:text-[#d7b875]"
            >
              {name}
            </a>
          ))}
        </div>

        <p className="mt-10 text-[10px] tracking-wide">
          © 2026 Rajanganaya Tourism. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
