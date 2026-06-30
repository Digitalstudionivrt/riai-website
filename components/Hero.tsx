import Image from "next/image";

export default function Hero() {
  return (
    <header className="relative flex min-h-[90vh] justify-center pt-[150px] text-center text-white">
      <Image
        className="!fixed z-0 object-cover"
        src="/images/heroimage.png"
        alt="Black and white bed linen"
        fill
        priority
        sizes="100vw"
      />
      {/* dark overlay (image ke saath fixed) */}
      <div className="fixed inset-0 z-[1] bg-black/40" />

      <div className="relative z-[2] max-w-[760px] px-6 py-16">
        <h1 className="animate-heroFadeUp opacity-0 [animation-delay:0.15s] motion-reduce:animate-none motion-reduce:opacity-100 mb-2 text-[64px] font-medium [-webkit-text-stroke:0.9px_currentColor] [text-shadow:0_2px_20px_rgba(0,0,0,0.4)]">
          Ria is our Happiness.
        </h1>
        <p className="animate-heroFadeUp opacity-0 [animation-delay:0.4s] motion-reduce:animate-none motion-reduce:opacity-100 mb-4 text-[1.05rem] leading-[1.9] text-white/90">
          A beautiful collection of Ria&apos;s childhood and adulthood pictures
          for her upcoming wedding.
        </p>
      </div>
    </header>
  );
}
