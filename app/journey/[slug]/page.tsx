import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGrid from "@/components/PhotoGrid";
import Reveal from "@/components/Reveal";

// Image helper: prefix + count se /images/prefix1.png, prefix2.png ... banata hai.
const imgs = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/images/${prefix}${i + 1}.png`);

type Category = {
  name: string;
  photos: string[];
  cols?: 2 | 3 | 4;
  aspect?: string;
  imgFit?: string;
};
type Journey = {
  title: string;
  intro: string;
  heroImage?: string;
  heroAspect?: string;
  heroFull?: boolean;
  photos?: string[];
  categories?: Category[];
};

// Har journey ka apna content + apni images.
// public/images/ mein images add karo aur neeche count adjust karo.
const journeys: Record<string, Journey> = {
  "rias-journey-from-childhood-to-adulthood-through-the-lens-of-happiness": {
    title:
      "Ria's Journey: From Childhood to Adulthood Through the Lens of Happiness",
    intro:
      "Click above picture for more stories and gallery images. Explore the heartwarming story of Ria Bhatia's upcoming wedding through a collection of childhood and adulthood pictures, capturing the essence of her happiness and growth over the years.",
    heroImage: "/images/childhood.png",
    categories: [
      {
        name: "Parents (Jyoti and Rajan)",
        photos: imgs("parents", 2),
        cols: 2,
        aspect: "aspect-[4/3]",
      },
      {
        name: "Baby years",
        photos: imgs("baby", 4),
        cols: 2,
        aspect: "aspect-[4/3]",
        imgFit: "object-cover object-top",
      },
      {
        name: "Grand parents",
        photos: imgs("grandparents", 4),
        cols: 2,
        aspect: "aspect-[4/3]",
      },
      { name: "Sister (Veda)", photos: imgs("sister", 9), cols: 3 },
      { name: "Immediate family", photos: imgs("family", 6), cols: 3 },
      { name: "School and work years", photos: imgs("school", 12), cols: 3 },
      { name: "Friends", photos: imgs("friends", 13), cols: 3 },
      {
        name: "Best Friends - Maya Bhatia & Rue Meili Bhatia",
        photos: imgs("bestfriends", 7),
        cols: 3,
      },
      { name: "Travels", photos: imgs("travels", 3), cols: 3 },
      { name: "Special moments", photos: imgs("special", 12), cols: 4 },
    ],
  },
  "rias-journey-from-engagement-to-wedding-day": {
    title: "Ria's Journey: From Engagement to Wedding Day",
    intro:
      "Click above picture for more stories and gallery images. Follow Ria Bhatia's life story since she got engaged to her Wedding Day. Join us on this heartwarming journey filled with memories and love.",
    heroImage: "/images/blog2.png",
    heroFull: true,
    categories: [
      {
        name: "Engagement",
        photos: imgs("engagement", 6),
        cols: 2,
        aspect: "aspect-[1/1]",
      },
      {
        name: "Engagement Party",
        photos: imgs("prewedding", 4),
        cols: 2,
        aspect: "aspect-[1/1]",
      },
      {
        name: "Sangeet",
        photos: [
          ...imgs("wedding", 4),
          "/images/friends1.png",
          "/images/sanget.png",
        ],
        cols: 3,
      },
      
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(journeys).map((slug) => ({ slug }));
}

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = journeys[slug as keyof typeof journeys];
  if (!data) notFound();

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="relative z-[3] bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-[1250px] px-6">
            <div className="mb-10 text-center sm:mb-14">
              <h1 className="mx-auto max-w-[850px] text-center text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold leading-[1.3]">
                {data.title}
              </h1>
              <p className="mx-auto mt-4 max-w-[860px] text-[1.05rem] leading-[1.6] text-muted">
                {data.intro}
              </p>
            </div>

            {data.heroImage &&
              (data.heroFull ? (
                <div className="mx-auto mb-14 max-w-[420px]">
                  <Image
                    src={data.heroImage}
                    alt={data.title}
                    width={656}
                    height={1094}
                    sizes="420px"
                    className="h-auto w-full rounded-xl"
                    priority
                  />
                </div>
              ) : (
                <div className="mx-auto mb-14 max-w-[820px]">
                  <div
                    className={`relative ${data.heroAspect ?? "aspect-[3/2]"} w-full overflow-hidden rounded-xl`}
                  >
                    <Image
                      src={data.heroImage}
                      alt={data.title}
                      fill
                      sizes="820px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              ))}

            {data.categories ? (
              <div className="space-y-12 sm:space-y-16">
                {data.categories.map((cat) => (
                  <Reveal key={cat.name}>
                    <h2 className="mb-6 text-center text-[clamp(1.7rem,3vw,2.6rem)] font-semibold">
                      {cat.name}
                    </h2>
                    <PhotoGrid
                      photos={cat.photos}
                      cols={cat.cols}
                      aspect={cat.aspect}
                      imgFit={cat.imgFit}
                    />
                  </Reveal>
                ))}
              </div>
            ) : (
              <PhotoGrid photos={data.photos ?? []} />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
