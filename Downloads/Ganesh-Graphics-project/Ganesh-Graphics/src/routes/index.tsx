import { createFileRoute } from "@tanstack/react-router";
import {
  Flag, BookOpen, Library, Newspaper, IdCard, Briefcase, Palette, Wand2, Printer,
  ScanLine, FileStack, ClipboardList, PenTool, Signpost, Mail, Image as ImageIcon,
  Phone, MapPin, MessageCircle, Menu, X, Stamp, Trophy, Layers, Shirt,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import img0 from "@/assets/services/flex-prints.jpg";
import img1 from "@/assets/services/binding.jpg";
import img2 from "@/assets/services/hard-binding.jpg";
import img3 from "@/assets/services/books.jpg";
import img4 from "@/assets/services/brochures.jpg";
import img5 from "@/assets/services/business-cards.jpg";
import img6 from "@/assets/services/documents.jpg";
import img7 from "@/assets/services/colour-printing.jpg";
import img8 from "@/assets/services/custom-printing.jpg";
import img9 from "@/assets/services/digital-printing.jpg";
import img10 from "@/assets/services/scanning.jpg";
import img11 from "@/assets/services/flyers.jpg";
import img12 from "@/assets/services/forms.jpg";
import img13 from "@/assets/services/graphic-design.jpg";
import img14 from "@/assets/services/signage-board.jpg";
import img15 from "@/assets/services/stationery.jpg";
import img16 from "@/assets/services/posters.jpg";
import shopBoard from "@/assets/shop/shop_front.webp.asset.json";
import shopFront from "@/assets/shop/shop_inside.webp.asset.json";
import logo from "@/assets/ganesh-graphics-logo.png.asset.json";
import acrylic from "@/assets/services/acrylic.jpg";
import preInk from "@/assets/services/pre-ink.jpg";
import selfInk from "@/assets/services/self-ink.jpg";
import rubberStamp from "@/assets/services/rubber-stamp.jpg";
import mementos from "@/assets/services/mementos.jpg";
import idCards from "@/assets/services/id-cards.jpg";
import screenPrinting from "@/assets/services/screen-printing.jpg";
import envelopes from "@/assets/services/envelopes.jpg";

const PHONE = "6360152045";
const EMAIL = "sriganeshgraphics4787@gmail.com";
const WHATSAPP = `https://wa.me/91${PHONE}?text=${encodeURIComponent("Hello Ganesh Graphics, I would like to enquire about printing.")}`;
const ADDRESS = "133, APC Cir Rd, Nanjapura, Bande Nalla Sandra Road, Jigani, Karnataka 560105";
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Ganesh Graphics, " + ADDRESS)}`;

const existingServices = [
  { name: "Banners", icon: Flag, desc: "Flex and vinyl banners for shops, events and celebrations." },
  { name: "Binding", icon: BookOpen, desc: "Spiral, wiro and thermal binding for reports and files." },
  { name: "Binding services", icon: Library, desc: "Hard and soft binding for projects, theses and records." },
  { name: "Books", icon: Library, desc: "Book printing in small or large runs, cover to cover." },
  { name: "Brochure printing", icon: Newspaper, desc: "Folded brochures that present your business clearly." },
  { name: "Business card printing", icon: IdCard, desc: "Crisp cards on premium stock with matte or gloss finish." },
  { name: "Business document printing", icon: Briefcase, desc: "Reports, proposals and presentations, neatly printed." },
  { name: "Colour printing", icon: Palette, desc: "Vivid, true-to-screen colour on every page." },
  { name: "Custom printing", icon: Wand2, desc: "Something unusual in mind? We'll print it your way." },
  { name: "Digital printing", icon: Printer, desc: "Fast, sharp digital prints for short-run jobs." },
  { name: "Document scanning", icon: ScanLine, desc: "Scan papers and photos into clean digital files." },
  { name: "Flyers & brochures", icon: FileStack, desc: "Eye-catching flyers to spread the word locally." },
  { name: "Form printing", icon: ClipboardList, desc: "Bill books, receipts, application and office forms." },
  { name: "Graphic design", icon: PenTool, desc: "Logos, layouts and artwork designed in-house." },
  { name: "Signage boards", icon: Signpost, desc: "Shop boards, LED and acrylic signs that make your business stand out." },
  { name: "Letterhead & business cards", icon: Mail, desc: "A matching stationery set for a professional look." },
  { name: "Posters", icon: ImageIcon, desc: "Large posters for promotions, events and décor." },
].map((s, i) => ({ ...s, img: [img0,img1,img2,img3,img4,img5,img6,img7,img8,img9,img10,img11,img12,img13,img14,img15,img16][i] }));

type Service = {
  name: string;
  icon: LucideIcon;
  desc: string;
  img?: string | undefined;
  photos?: { label: string; img: string }[];
};

const services: Service[] = [
  ...existingServices,
  { name: "Acrylic", icon: Layers, desc: "Custom acrylic nameplates, displays and signs for your business.", img: acrylic },
  {
    name: "Seals", icon: Stamp,
    desc: "Custom seals and stamps for your business and office needs.",
    photos: [
      { label: "Pre-ink", img: preInk },
      { label: "Self-ink", img: selfInk },
      { label: "Rubber stamp", img: rubberStamp },
    ],
  },
  { name: "Mementos", icon: Trophy, desc: "Personalised mementos and awards for events, achievements and celebrations.", img: mementos },
  { name: "ID cards", icon: IdCard, desc: "Professional ID cards for staff, students and events.", img: idCards },
  { name: "Screen printing", icon: Shirt, desc: "Screen-printed designs for clothing and promotional items.", img: screenPrinting },
  { name: "Envelopes", icon: Mail, desc: "Custom printed envelopes to match your business stationery.", img: envelopes },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ganesh Graphics — Printing & Graphic Design in Jigani" },
      { name: "description", content: "Banners, binding, brochures, business cards, colour and digital printing, scanning and graphic design in Jigani, Karnataka. Call 6360152045." },
      { property: "og:title", content: "Ganesh Graphics — A Choice of Colors" },
      { property: "og:description", content: "Printing and graphic design services in Jigani, Karnataka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function CmykDots({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`} aria-hidden>
      <span className="size-3 rounded-full bg-cyan" />
      <span className="size-3 rounded-full bg-magenta" />
      <span className="size-3 rounded-full bg-yellow" />
      <span className="size-3 rounded-full bg-foreground" />
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const nav = [["Services", "#services"], ["About", "#about"], ["Contact", "#contact"]] as const;
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#top" className="shrink-0">
            <img src={logo.url} alt="Ganesh Graphics logo" className="h-12 w-auto" fetchPriority="high" />
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="font-medium hover:text-accent">{l}</a>
            ))}
            <a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-semibold text-accent-foreground hover:opacity-90">
              <Phone className="size-4" /> Call now
            </a>
          </nav>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t px-4 py-3 md:hidden">
            {nav.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="py-2 font-medium">{l}</a>
            ))}
            <a href={`tel:+91${PHONE}`} className="mt-2 rounded-full bg-accent py-2 text-center font-semibold text-accent-foreground">Call {PHONE}</a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
            <div>
              <CmykDots className="mb-6" />
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
                Print that speaks <span className="font-serif italic text-accent">in colour.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                Banners, business cards, brochures, binding and everything in between — designed and printed
                with care at Ganesh Graphics, Jigani.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-lg hover:opacity-90">
                  <Phone className="size-5" /> {PHONE}
                </a>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-primary-foreground">
                  <MessageCircle className="size-5" /> WhatsApp us
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 -rotate-3 rounded-3xl bg-brand-gradient opacity-90" />
              <div className="relative rounded-3xl bg-card p-8 shadow-2xl">
                <img src={logo.url} alt="Ganesh Graphics — A Choice of Colors" className="w-full" />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-secondary py-20">
          <div className="mx-auto max-w-6xl px-4">
            <p className="font-semibold uppercase tracking-widest text-accent">What we do</p>
            <h2 className="mt-2 text-3xl font-extrabold text-primary sm:text-4xl">Our services</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const tint = ["text-cyan", "text-magenta", "text-accent", "text-primary"][i % 4];
                return (
                  <article key={s.name} className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {s.photos ? (
                        <div className="grid size-full grid-cols-3 divide-x bg-muted">
                          {s.photos.map((photo) => (
                            <figure key={photo.label} className="flex min-w-0 flex-col">
                              <div className="min-h-0 flex-1 overflow-hidden">
                                <img src={photo.img} alt={`${photo.label} seal`} loading="lazy" width={512} height={768} className="size-full object-contain transition duration-500 group-hover:scale-105" />
                              </div>
                              <figcaption className="flex min-h-10 items-center justify-center bg-card px-1 py-2 text-center text-xs font-semibold">{photo.label}</figcaption>
                            </figure>
                          ))}
                        </div>
                      ) : (
                        <img src={s.img} alt={s.name} loading="lazy" width={944} height={704} className="size-full object-cover transition duration-500 group-hover:scale-105" />
                      )}
                      <span className={`absolute left-3 grid size-10 place-items-center rounded-full bg-card shadow-md ${s.photos ? "top-3" : "bottom-3"}`}>
                        <s.icon className={`size-5 ${tint}`} />
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold">{s.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <p className="font-semibold uppercase tracking-widest text-accent">About us</p>
            <h2 className="mt-2 text-3xl font-extrabold text-primary sm:text-4xl">Your local print partner in Jigani</h2>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
              <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-8 text-primary-foreground shadow-2xl sm:p-10">
                <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary-foreground/10" aria-hidden />
                <div className="relative">
                  <div className="grid size-20 place-items-center rounded-full border-4 border-primary-foreground/30 bg-primary-foreground/15 text-3xl font-extrabold">SH</div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] opacity-80">Founder &amp; Proprietor</p>
                  <p className="mt-1 text-3xl font-extrabold">Siddayya Hiremath</p>
                  <p className="mt-4 font-serif text-lg italic opacity-95">“Every job, big or small, gets the same care — sharp print, true colour and on-time delivery.”</p>
                  <div className="mt-8 grid gap-2 text-sm">
                    <a href={`tel:+91${PHONE}`} className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 px-4 py-3 hover:bg-primary-foreground/20"><Phone className="size-4 shrink-0" /> +91 {PHONE}</a>
                    <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 px-4 py-3 hover:bg-primary-foreground/20"><MessageCircle className="size-4 shrink-0" /> WhatsApp</a>
                    <a href={`mailto:${EMAIL}`} className="flex min-w-0 items-center gap-3 rounded-xl bg-primary-foreground/10 px-4 py-3 hover:bg-primary-foreground/20"><Mail className="size-4 shrink-0" /> <span className="truncate">{EMAIL}</span></a>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-lg text-muted-foreground">
                  From a single business card to thousands of flyers, Ganesh Graphics handles design, printing,
                  scanning, binding and signage under one roof. Bring your idea or your file — we'll take care of the rest.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <figure className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <img src={shopFront.url} alt="Ganesh Graphics shop front in Jigani" loading="lazy" width={680} height={510} className="aspect-[4/3] w-full object-cover" />
                    <figcaption className="px-4 py-3 text-sm font-medium">Our shop in Jigani</figcaption>
                  </figure>
                  <figure className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <img src={shopBoard.url} alt="Ganesh Graphics shop signboard" loading="lazy" width={680} height={307} className="aspect-[4/3] w-full bg-muted object-contain" />
                    <figcaption className="px-4 py-3 text-sm font-medium">Visit us — look for our board</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-primary py-20 text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Visit or call us</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <a href={`tel:+91${PHONE}`} className="rounded-2xl bg-primary-foreground/10 p-6 hover:bg-primary-foreground/20">
                <Phone className="size-7" /><p className="mt-3 text-sm opacity-80">Call us</p><p className="text-xl font-bold">+91 {PHONE}</p>
              </a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rounded-2xl bg-primary-foreground/10 p-6 hover:bg-primary-foreground/20">
                <MessageCircle className="size-7" /><p className="mt-3 text-sm opacity-80">WhatsApp</p><p className="text-xl font-bold">+91 {PHONE}</p>
              </a>
              <a href={`mailto:${EMAIL}`} className="min-w-0 rounded-2xl bg-primary-foreground/10 p-6 hover:bg-primary-foreground/20 sm:col-span-2 lg:col-span-1">
                <Mail className="size-7" /><p className="mt-3 text-sm opacity-80">Email</p><p className="break-all text-lg font-bold">{EMAIL}</p>
              </a>
              <a href={MAP_URL} target="_blank" rel="noreferrer" className="rounded-2xl bg-primary-foreground/10 p-6 hover:bg-primary-foreground/20 sm:col-span-2 lg:col-span-3">
                <MapPin className="size-7" /><p className="mt-3 text-sm opacity-80">Address · open in Maps</p><p className="text-lg font-bold">{ADDRESS}</p>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Ganesh Graphics · Proprietor Siddayya Hiremath</p>
          <CmykDots />
        </div>
      </footer>
    </div>
  );
}
