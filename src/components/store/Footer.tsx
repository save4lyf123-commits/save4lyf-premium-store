const cols = [
  { title: "Shop", links: ["New Arrivals", "Women", "Men", "Jewelry", "Home", "Sale"] },
  { title: "Maison", links: ["Our Story", "Ateliers", "Sustainability", "Journal", "Press"] },
  { title: "Care", links: ["Contact", "Shipping", "Returns", "Repairs", "Size Guide", "FAQ"] },
];

const Footer = () => (
  <footer className="bg-background pt-20 pb-10">
    <div className="container">
      <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-border">
        <div>
          <a href="/" className="font-serif text-2xl tracking-[0.2em] uppercase">
            save<span className="text-accent">4</span>lyf
          </a>
          <p className="text-sm text-muted-foreground mt-5 leading-relaxed max-w-xs">
            Timeless apparel, accessories and fine jewelry — crafted to be saved, worn, and loved for life.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="eyebrow mb-5 text-foreground">{c.title}</h4>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors underline-link">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-xs text-muted-foreground">
        <p>© 2026 save4lyf. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="underline-link">Privacy</a>
          <a href="#" className="underline-link">Terms</a>
          <a href="#" className="underline-link">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
