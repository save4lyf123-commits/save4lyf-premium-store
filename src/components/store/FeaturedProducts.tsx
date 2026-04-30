import ProductCard from "./ProductCard";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

const products = [
  { image: p1, name: "Oat Cashmere Crewneck", price: "$385", tag: "New" },
  { image: p2, name: "Caramel Structured Tote", price: "$640" },
  { image: p3, name: "Atelier Gold Chain", price: "$220", tag: "Bestseller" },
  { image: p4, name: "Sand Trench, Long", price: "$895" },
];

const FeaturedProducts = () => (
  <section className="container py-24 md:py-32">
    <div className="flex items-end justify-between mb-12 md:mb-16 gap-6">
      <div>
        <p className="eyebrow mb-4">Curated Selection</p>
        <h2 className="font-serif text-4xl md:text-5xl">Quietly iconic.</h2>
      </div>
      <a href="#" className="eyebrow underline-link hidden sm:inline-block">View All</a>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-8">
      {products.map((p) => <ProductCard key={p.name} {...p} />)}
    </div>
  </section>
);

export default FeaturedProducts;
