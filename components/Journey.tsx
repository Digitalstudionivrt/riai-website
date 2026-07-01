import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function JourneySection() {
  return (
    <section className="relative z-[3] bg-white">
      <Reveal className="mx-auto grid max-w-[1440px] grid-cols-1 gap-9 px-5 py-8 md:grid-cols-2 md:gap-10 md:px-20 md:py-[60px]">
        <div className="flex flex-col">
          <Link
            href="/journey/rias-journey-from-childhood-to-adulthood-through-the-lens-of-happiness"
            className="group relative block h-[260px] w-full cursor-pointer overflow-hidden sm:h-[320px] md:h-[360px]"
          >
            <Image
              src="/images/childhood.png"
              alt="Ria's childhood photo"
              fill
              className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Link>
          <h2 className="mt-5 text-[clamp(1.25rem,3vw,26px)] font-semibold leading-[1.3] sm:mt-6">
            Ria&apos;s Journey: From Childhood to Adulthood Through the Lens of
            Happiness
          </h2>
          <p className="mt-[14px] text-[16px] leading-[1.3] text-[#444]">
            Click above picture for more stories and gallery images. Explore the
            heartwarming story of Ria Bhatia&apos;s upcoming wedding through a
            collection of childhood and adulthood pictures, capturing the
            essence of her happiness and growth over the years.
          </p>
        </div>

        <div className="flex flex-col">
          <Link
            href="/journey/rias-journey-from-engagement-to-wedding-day"
            className="group relative block h-[260px] w-full cursor-pointer overflow-hidden sm:h-[320px] md:h-[360px]"
          >
            <Image
              src="/images/wedding.png"
              alt="Ria in wedding outfit"
              fill
              className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Link>
          <h2 className="mt-5 text-[clamp(1.25rem,3vw,26px)] font-semibold leading-[1.3] sm:mt-6">
            Ria&apos;s Journey: From Engagement to Wedding Day
          </h2>
          <p className="mt-[14px] text-[16px] leading-[1.3] text-[#444]">
            Click above picture for more stories and gallery images. Follow Ria
            Bhatia&apos;s life story since she got engaged to her Wedding Day.
            Join us on this heartwarming journey filled with memories and love.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
