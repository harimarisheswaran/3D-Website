export default function Footer() {
  return (
    <footer className="border-t border-white/20 bg-black px-6 pb-8 pt-16 text-white/70">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
        <div>
          <h3 className="mb-6 text-2xl font-bold tracking-widest text-white">AURA</h3>
          <p className="text-sm leading-relaxed">Precision | Crafted | Timeless</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Collection</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#experience" className="transition-colors hover:text-white">AURA Signature</a></li>
            <li><a href="#specs" className="transition-colors hover:text-white">Watch Specs</a></li>
            <li><a href="#preorder" className="transition-colors hover:text-white">Launch Edition</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="transition-colors hover:text-white">FAQ</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Warranty</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Newsletter</h4>
          <p className="mb-4 text-sm">Get launch updates and private preview invites.</p>
          <div className="flex flex-col xs:flex-row gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded border border-white/20 bg-white/10 px-4 py-2 text-sm text-white focus:border-white/50 focus:outline-none"
            />
            <button className="rounded bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#c0c0c0] shrink-0">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-8 text-center text-xs">
        &copy; {new Date().getFullYear()} AURA. All rights reserved.
      </div>
    </footer>
  );
}
