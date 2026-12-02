import { site } from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-bone/60">
      <div className="mx-auto max-w-site px-6 py-20 md:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl tracking-[0.35em] text-bone">HUIZAR</p>
            <p className="eyebrow mt-2 text-bronze-light tracking-[0.5em]">Builders</p>
            <p className="mt-8 max-w-sm text-sm font-light leading-relaxed">
              {site.tagline}. Serving {site.serviceArea}.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="eyebrow text-bone/40">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="#residences" className="hover:text-bone">Residences</a></li>
              <li><a href="#services" className="hover:text-bone">Services</a></li>
              <li><a href="#process" className="hover:text-bone">Process</a></li>
              <li><a href="#inquire" className="hover:text-bone">Inquire</a></li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-bone/40">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              {site.address && <li>{site.address}</li>}
              {site.phone && (
                <li><a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="hover:text-bone">{site.phone}</a></li>
              )}
              {site.email && (
                <li><a href={`mailto:${site.email}`} className="hover:text-bone">{site.email}</a></li>
              )}
              <li><a href="#inquire" className="hover:text-bone">Arrange a private consultation</a></li>
              {site.instagram && <li><a href={site.instagram} className="hover:text-bone" rel="noopener" target="_blank">Instagram</a></li>}
              {site.houzz && <li><a href={site.houzz} className="hover:text-bone" rel="noopener" target="_blank">Houzz</a></li>}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-bone/10 pt-8 text-xs md:flex-row md:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          {site.licenseNumber && <p>California License #{site.licenseNumber}</p>}
        </div>
      </div>
    </footer>
  );
}
