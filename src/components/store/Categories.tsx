import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";

const cats = [
  { name: "Knitwear", img: p1 },
  { name: "Leather Goods", img: p2 },
  { name: "Fine Jewelry", img: p3 },
];

const Categories = () => (
  <section className="container py-24 md:py-32">
    <div className="text-center mb-14">
      <p className="eyebrow mb-4">Shop by Category</p>
      <h2 className="font-serif text-4xl md:text-5xl">The Essentials.</h2>
    </div>
    <div className="grid md:grid-cols-3 gap-6">
      {cats.map((c) => (
        <a key={c.name} href="#" className="group relative aspect-[3/4] overflow-hidden block">
          <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-background">
            <h3 className="font-serif text-3xl mb-2">{c.name}</h3>
            <span className="eyebrow !text-background/90 underline-link">Explore →</span>
          </div>
        </a>
      ))}
    </div>
  </section>
);

export default Categories;
