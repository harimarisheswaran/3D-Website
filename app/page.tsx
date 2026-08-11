import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductTransformScroll from "@/components/ProductTransformScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";

const features = [
  {
    title: "Titanium Case",
    value: "42 mm",
    detail: "CNC-milled shell engineered for low weight and impact stability.",
  },
  {
    title: "Crystal",
    value: "Sapphire",
    detail: "Scratch-resistant top glass with anti-reflective interior coating.",
  },
  {
    title: "Battery",
    value: "96 hrs",
    detail: "Adaptive power profile based on gesture and motion detection.",
  },
  {
    title: "Audio Engine",
    value: "Spatial",
    detail: "Directional acoustic channel tuned for clear voice and deep bass.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section id="experience" className="scroll-mt-28">
        <ProductTransformScroll>
          <ProductTextOverlays />
        </ProductTransformScroll>
      </section>

      <section id="story" className="relative border-t border-white/10 bg-gradient-to-b from-[#090909] via-black to-black px-6 py-24 scroll-mt-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-white/60">Design Narrative</p>
            <h2 className="text-3xl font-semibold leading-tight md:text-6xl">Built for fast days, quiet nights, and every second between.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-white/75">
            <p>
              AURA combines watch architecture with an immersive sound system, wrapped in a silhouette that stays clean from boardroom to late flight.
            </p>
            <p>
              Every surface and edge was refined with one rule: remove visual noise, keep only what improves comfort, clarity, and confidence.
            </p>
            <a href="#preorder" className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black">
              RESERVE AURA
            </a>
          </div>
        </div>
      </section>

      <section id="specs" className="px-6 py-24 scroll-mt-28">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-white/60">Specifications</p>
          <h3 className="mb-12 text-3xl font-semibold md:text-5xl">Engineered details that matter daily.</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">{feature.title}</p>
                <p className="mt-4 text-3xl font-semibold">{feature.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{feature.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="preorder" className="px-6 pb-24 scroll-mt-28">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-white/20 bg-[radial-gradient(circle_at_top,#2a2a2a,black_70%)] p-6 md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-white/55">Limited Launch</p>
            <h4 className="mt-3 text-3xl font-semibold md:text-4xl">Pre-order opens this week.</h4>
            <p className="mt-3 max-w-2xl text-white/75">Secure priority shipping, engraved caseback, and exclusive launch strap options.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-7 py-3 text-sm font-bold tracking-[0.16em] text-black">PRE-ORDER NOW</button>
            <button className="rounded-full border border-white/35 px-7 py-3 text-sm font-bold tracking-[0.16em] text-white">BOOK DEMO</button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
