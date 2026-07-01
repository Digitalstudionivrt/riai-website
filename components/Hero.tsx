import Image from "next/image";

export default function Hero() {
  return (
    <header className="relative flex min-h-[60svh] items-center justify-center pt-0 text-center text-white md:min-h-[90svh] md:items-start md:pt-[150px]">
      <Image
        className="!fixed inset-0 z-0 object-cover object-center"
        src="/images/heroimage.png"
        alt="Black and white bed linen"
        fill
        priority
        sizes="100vw"
      />
      {/* dark overlay (image ke saath fixed) */}
      <div className="fixed inset-0 z-[1] bg-black/40" />

      <div className="relative z-[2] max-w-[760px] px-6 py-12 sm:py-16">
        <h1 className="animate-heroFadeUp opacity-0 [animation-delay:0.15s] motion-reduce:animate-none motion-reduce:opacity-100 mb-2 text-[clamp(2rem,7vw,64px)] font-medium [-webkit-text-stroke:0.5px_currentColor] [text-shadow:0_2px_20px_rgba(0,0,0,0.4)] md:[-webkit-text-stroke:0.9px_currentColor]">
          Ria is our Happiness.
        </h1>
        <p className="animate-heroFadeUp opacity-0 [animation-delay:0.4s] motion-reduce:animate-none motion-reduce:opacity-100 mb-4 text-[clamp(0.95rem,2.5vw,1.05rem)] leading-[1.8] text-white/90 sm:leading-[1.9]">
          A beautiful collection of Ria&apos;s childhood and adulthood pictures
          for her upcoming wedding.
        </p>
      </div>
    </header>
  );
}
