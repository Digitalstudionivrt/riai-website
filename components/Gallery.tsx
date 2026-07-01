import Image from "next/image";
import Reveal from "@/components/Reveal";

const MAIN_GALLERY =
  "https://rebeccayalephotography.client-gallery.com/gallery/ria-and-prabhu";

const photos = [
  "/images/gallery1.png",
  "/images/gallery2.png",
  "/images/gallery3.png",
  "/images/gallery4.png",
];

const galleryLinks = [
  { label: "Main Gallery", url: MAIN_GALLERY },
  { label: "Day 1 Previews", url: `${MAIN_GALLERY}/day-1-previews` },
  { label: "Day 2 Previews", url: `${MAIN_GALLERY}/day-2-previews` },
  { label: "Day 3 Previews", url: `${MAIN_GALLERY}/day-3-previews` },
];

const videoLinks = [
  { label: "Wedding Post", url: "https://www.instagram.com/p/C9cxTd3vd1O/" },
  { label: "Reel 1", url: "https://www.instagram.com/reel/C9hq5M6pARa/" },
  { label: "Reel 2", url: "https://www.instagram.com/reel/C9YawZxycx_/" },
  { label: "Reel 3", url: "https://www.instagram.com/reel/C9xqeXQynGM/" },
  {
    label: "Photographer's Post",
    url: "https://www.instagram.com/rebeccayale/p/C9YIBNRS4mI/",
  },
  {
    label: "Photographer's Highlights",
    url: "https://www.instagram.com/rebeccayale/p/C9cxTd3vd1O/",
  },
];

const WHATSAPP_FOLDER =
  "https://1drv.ms/f/s!Ald0IjaoFAUCmJdnK6MkxZq98FIzew?e=TrTOcP";

const btnClass =
  "inline-block rounded-full border border-fg px-6 py-[0.7rem] text-[0.9rem] tracking-[0.01em] transition-colors hover:bg-fg hover:text-white";

export default function Gallery() {
  return (
    <section className="relative z-[3] bg-white py-12 sm:py-16" id="gallery">
      <div className="mx-auto max-w-[1100px] px-6">
        <Reveal className="mb-12 text-center">
          <h2 className="mb-0 text-[clamp(2rem,4vw,3rem)] font-semibold">
            Ria and Prabhu&apos;s Wedding
          </h2>
          <p className="text-[1rem] text-muted">
            Explore Ria and Prabhu&apos;s wedding image gallery.
          </p>
        </Reveal>

        <Reveal className="mx-auto grid max-w-[1000px] grid-cols-2 gap-5 max-[720px]:grid-cols-1 sm:gap-10">
          {photos.map((src, i) => (
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[#f0f0f0]"
              key={i}
            >
              <Image
                src={src}
                alt={`Wedding photo ${i + 1}`}
                fill
                sizes="(max-width: 720px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-14 grid gap-10">
          <div>
            <h3 className="mb-[1.1rem] text-center text-[0.9rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Photo Galleries
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {galleryLinks.map((l) => (
                <a
                  className={btnClass}
                  key={l.label}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-[1.1rem] text-center text-[0.9rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Wedding Videos
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {videoLinks.map((l) => (
                <a
                  className={btnClass}
                  key={l.label}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-[1.1rem] text-center text-[0.9rem] font-semibold uppercase tracking-[0.12em] text-muted">
              More Photos &amp; Videos
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                className={btnClass}
                href={WHATSAPP_FOLDER}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Pictures &amp; Videos (OneDrive)
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 text-center text-[0.95rem] text-muted">
          Full galleries by{" "}
          <a
            href="https://rebeccayalephotography.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-[3px]"
          >
            Rebecca Yale Photography
          </a>{" "}
          &middot; Videography by{" "}
          <a
            href="https://www.miguelgarciastudios.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-[3px]"
          >
            Miguel Garcia – Timeless Wedding Videography
          </a>
        </Reveal>
      </div>
    </section>
  );
}
