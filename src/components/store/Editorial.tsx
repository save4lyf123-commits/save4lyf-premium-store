import img from "@/assets/product-4.jpg";
import { Button } from "@/components/ui/button";

const Editorial = () => (
  <section className="bg-secondary">
    <div className="container grid md:grid-cols-2 items-center gap-12 md:gap-20 py-24 md:py-32">
      <div className="aspect-[4/5] overflow-hidden shadow-soft">
        <img src={img} alt="The Atelier Trench" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="max-w-md">
        <p className="eyebrow mb-5">The Atelier — Volume 04</p>
        <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] mb-6">
          A wardrobe that <em>outlasts</em> the season.
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Each piece is made in small batches with natural fibres, considered cuts, and finishings
          that age beautifully. Designed to be worn for decades — never discarded.
        </p>
        <Button size="lg" className="rounded-none px-8 h-12 tracking-widest text-xs uppercase">
          Read the Journal
        </Button>
      </div>
    </div>
  </section>
);

export default Editorial;
