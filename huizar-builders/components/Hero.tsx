import Photo from "./Photo";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      {/* Optional: swap for a slow, silent looping video with this image as its poster. */}
      <Photo src="/images/hero.jpg" label="A completed Huizar Builders residence at dusk" className="absolute inset-0 scale-105" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/85" />

      <div className="relative z-10 mx-auto flex h-full max-w-site flex-col justify-end px-6 pb-20 md:px-12 md:pb-28">
        <p className="eyebrow text-bronze-light mb-6">{site.serviceArea}</p>
        <h1 className="display max-w-4xl text-bone text-5xl sm:text-6xl md:text-7xl lg:text-[5.75rem]">
          Residences of <em className="italic text-sand">enduring</em> quality.
        </h1>
        <p className="mt-8 max-w-xl text-base md:text-lg font-light leading-relaxed text-bone/80">
          Huizar Builders constructs custom estates and hillside homes for clients who expect every
          detail, seen and unseen, to be done properly.
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <a href="#inquire" className="btn-solid">Arrange a Private Consultation</a>
          <a href="#residences" className="btn-outline-light">View Residences</a>
        </div>
      </div>

      <div className="absolute bottom-8 right-6 md:right-12 z-10 hidden md:flex items-center gap-4 text-bone/60">
        <span className="eyebrow">Scroll</span>
        <span className="h-px w-16 bg-bone/40" />
      </div>
    </section>
  );
}
