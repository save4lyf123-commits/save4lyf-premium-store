import { Search, ShoppingBag, User, Heart, Menu } from "lucide-react";

const links = ["New", "Women", "Men", "Jewelry", "Home", "Journal"];

const Header = () => (
  <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
    <div className="container flex items-center justify-between py-5">
      <button className="md:hidden" aria-label="Menu"><Menu className="h-5 w-5" /></button>

      <nav className="hidden md:flex items-center gap-8">
        {links.map((l) => (
          <a key={l} href="#" className="eyebrow underline-link hover:text-foreground transition-colors">{l}</a>
        ))}
      </nav>

      <a href="/" className="absolute left-1/2 -translate-x-1/2 font-serif text-2xl tracking-[0.2em] uppercase">
        save<span className="text-accent">4</span>lyf
      </a>

      <div className="flex items-center gap-5">
        <button aria-label="Search" className="hover:text-accent transition-colors"><Search className="h-[18px] w-[18px]" /></button>
        <button aria-label="Account" className="hidden sm:block hover:text-accent transition-colors"><User className="h-[18px] w-[18px]" /></button>
        <button aria-label="Wishlist" className="hidden sm:block hover:text-accent transition-colors"><Heart className="h-[18px] w-[18px]" /></button>
        <button aria-label="Bag" className="relative hover:text-accent transition-colors">
          <ShoppingBag className="h-[18px] w-[18px]" />
          <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-medium rounded-full h-4 w-4 flex items-center justify-center">2</span>
        </button>
      </div>
    </div>
  </header>
);

export default Header;
