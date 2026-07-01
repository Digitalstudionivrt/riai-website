import Reveal from "@/components/Reveal";

export default function Footer() {
  return (
    <footer className="relative z-[3] bg-[#1d1e20] pb-8 pt-6 text-center text-[#e8e8e8]">
      <Reveal className="mx-auto max-w-[1100px] px-6">
        <h2 className="mb-1 text-[clamp(1.5rem,4vw,2rem)] text-white">
          Amazing Memories
        </h2>
        <p className="mx-auto mb-0 max-w-[600px] px-4 text-[clamp(0.9rem,2.5vw,1rem)] text-[#fff]">
          Capturing precious moments from childhood to adulthood to wedding.
        </p>

        <p>
          <a
            href="mailto:rajanbhatia@hotmail.com"
            className="underline-offset-[3px]"
          >
            rajanbhatia@hotmail.com
          </a>
        </p>

        {/* <div className="mx-auto my-8 h-px w-[60px] bg-[#444]" /> */}

        {/* <p className="text-[0.85rem] leading-[1.9] text-[#8a8a8a]">
          Photography:{" "}
          <a href="#" rel="noopener noreferrer">
            Rebecca Yale Photography
          </a>
          <br />
          Videography:{" "}
          <a href="#" rel="noopener noreferrer">
            Miguel Garcia Studios
          </a>
        </p> */}

        <p className="mt-0 text-[0.8rem] text-[#fff]">
          © 2024. All rights reserved, Rajan Bhatia
        </p>
      </Reveal>
    </footer>
  );
}
