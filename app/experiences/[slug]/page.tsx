
import Link from "next/link";
import { notFound } from "next/navigation";
export const instant = false;
const experiences = {
  "hands-on-farming": {
    title: "Hands-on Farming",
    subtitle: "Experience the Heart of Sri Lankan Agriculture",
    description:
      "Discover the beauty of traditional Sri Lankan farming. Connect with nature, explore green fields and experience authentic village agricultural life.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Traditional farming", "Paddy field experience", "Nature connection", "Local farmer interaction"],
  },
  "food-and-culture": {
    title: "Food & Culture",
    subtitle: "Taste the Authentic Flavours of Sri Lanka",
    description:
      "Explore traditional village cuisine, discover authentic cooking methods and enjoy the warm hospitality of Sri Lankan culture.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Traditional village meals", "Sri Lankan cooking", "Local food experiences", "Cultural discovery"],
  },
  "stays-and-trails": {
    title: "Stays & Trails",
    subtitle: "Stay Close to Nature",
    description:
      "Escape the busy world and enjoy peaceful surroundings, beautiful landscapes and unforgettable nature experiences.",
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Nature-inspired stays", "Village trails", "Peaceful surroundings", "Scenic landscapes"],
  },
  "cable-car": {
    title: "Cable Car",
    subtitle: "Discover the Landscape from Above",
    description:
      "Enjoy a memorable aerial sightseeing experience and admire the beautiful natural surroundings from a different perspective.",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Scenic views", "Unique experience", "Nature photography", "Memorable moments"],
  },
  "fish-therapy": {
    title: "Fish Therapy",
    subtitle: "Relax, Refresh and Reconnect",
    description:
      "Enjoy a relaxing wellness experience surrounded by nature and discover a refreshing way to unwind.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Relaxing atmosphere", "Wellness experience", "Peaceful surroundings", "Nature-inspired relaxation"],
  },
  "royal-courtyard": {
    title: "Royal Courtyard",
    subtitle: "A Touch of Traditional Elegance",
    description:
      "Discover a charming space inspired by Sri Lankan heritage, traditional architecture and timeless village hospitality.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Traditional atmosphere", "Heritage-inspired design", "Relaxation", "Cultural charm"],
  },
  "yoga-and-ayurveda": {
    title: "Yoga & Ayurveda",
    subtitle: "Find Your Balance in Nature",
    description:
      "Slow down, breathe deeply and enjoy a peaceful wellness experience inspired by traditional Sri Lankan healing culture.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Yoga sessions", "Ayurveda-inspired wellness", "Peaceful environment", "Mind and body relaxation"],
  },
  "kayaking-boats": {
    title: "Kayaking Boats",
    subtitle: "Explore the Waterways",
    description:
      "Experience the calm beauty of the water while discovering the surrounding landscape through an exciting outdoor adventure.",
    image:
      "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Water adventures", "Scenic exploration", "Outdoor activities", "Nature photography"],
  },
  "night-camps": {
    title: "Night Camps",
    subtitle: "Unforgettable Nights Under the Stars",
    description:
      "Enjoy the magic of outdoor living, peaceful evenings and beautiful natural surroundings under the night sky.",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Outdoor camping", "Starry night atmosphere", "Campfire moments", "Nature experience"],
  },
  "yaga-and-festivals": {
    title: "Yaga & Festivals",
    subtitle: "Celebrate the Spirit of Village Traditions",
    description:
      "Discover traditional village celebrations, cultural activities and the colourful spirit of local heritage.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Traditional celebrations", "Village culture", "Local traditions", "Memorable experiences"],
  },
  "natural-water-pools": {
    title: "Natural Water Pools",
    subtitle: "Refresh Yourself in Nature",
    description:
      "Discover a refreshing natural escape surrounded by greenery, fresh air and peaceful tropical landscapes.",
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=2000&q=90",
    highlights: ["Natural surroundings", "Refreshing atmosphere", "Relaxation", "Scenic beauty"],
  },
};

type ExperienceSlug = keyof typeof experiences;

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(experiences, slug)) {
    notFound();
  }

  const experience = experiences[slug as ExperienceSlug];

  const galleryImages = [
    experience.image,
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
  ];


  return (
    <main className="min-h-screen bg-[#f8f6ef] text-[#173b2d]">
      <nav className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-6 py-6 text-white md:px-14">
        <Link href="/" className="text-xl font-bold tracking-[0.2em]">
          RAJANGANAYA
        </Link>
        <Link
          href="/#experiences"
          className="rounded-full border border-white/70 px-5 py-2 text-sm transition hover:bg-white hover:text-[#173b2d]"
        >
          ← All Experiences
        </Link>
      </nav>

      <section
        className="relative flex min-h-[75vh] items-end bg-cover bg-center px-6 pb-16 pt-32 md:px-16 md:pb-24"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(5,25,17,.88), rgba(5,25,17,.12)), url('${experience.image}')`,
        }}
      >
        <div className="relative z-10 max-w-4xl text-white">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-[#e2c48b]">
            Rajanganaya Tourism · Experiences
          </p>
          <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
            {experience.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
            {experience.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#a17d42]">
            Discover the Experience
          </p>
          <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
            Make Every Moment <span className="text-[#a17d42]">Meaningful.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg leading-9 text-[#53675b]">
            {experience.description}
          </p>
          <p className="mt-5 leading-8 text-[#53675b]">
            Experience the natural beauty and warm hospitality of Rajanganaya,
            Sri Lanka. Create special memories and discover something different
            with every visit.
          </p>
        </div>
      </section>

      <section className="bg-[#eae9dc] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#a17d42]">
            Experience Highlights
          </p>
          <h2 className="mb-12 text-4xl font-semibold md:text-5xl">
            What You Can Discover
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {experience.highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="border-t border-[#b9b49f] py-6"
              >
                <span className="text-sm text-[#a17d42]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{highlight}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6ef] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center raj-fade-up">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#a17d42]">
              Moments in Rajanganaya
            </p>
            <h2 className="text-4xl font-semibold md:text-6xl">
              Experience Gallery
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#647468]">
              Explore the beauty of nature and discover moments worth remembering.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {galleryImages.map((image, index) => (
              <div
                key={image}
                className={`group relative overflow-hidden rounded-2xl raj-fade-up ${
                  index === 0 ? "md:row-span-2 md:min-h-[620px]" : "min-h-[280px]"
                }`}
              >
                <img
                  src={image}
                  alt={`${experience.title} gallery image ${index + 1}`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-xs uppercase tracking-[0.3em] text-[#e2c48b]">
                    0{index + 1} / 04
                  </span>
                  <h3 className="mt-2 text-xl font-semibold">
                    {index === 0 ? experience.title : "Discover the Beauty"}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="px-6 py-24 text-center md:px-12">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#a17d42]">
          Plan Your Visit
        </p>
        <h2 className="mx-auto max-w-3xl text-4xl font-semibold md:text-6xl">
          Your Rajanganaya Experience Awaits.
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-[#647468]">
          Get in touch with us to learn more about this experience and plan
          your visit.
        </p>

        <a
          href="https://wa.me/?text=Hello%20Rajanganaya%20Tourism%2C%20I%20am%20interested%20in%20this%20experience."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block rounded-full bg-[#173b2d] px-10 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-[#a17d42]"
        >
          Enquire Now ↗
        </a>

        <div className="mt-12">
          <Link
            href="/#experiences"
            className="text-sm font-semibold text-[#987438] underline underline-offset-4"
          >
            ← Explore More Experiences
          </Link>
        </div>
      </section>

      <footer className="bg-[#102b21] px-6 py-8 text-center text-sm text-white/60">
        © 2026 Rajanganaya Tourism. Discover Nature. Experience Culture.
      </footer>
    </main>
  );
}
