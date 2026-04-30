import { Leaf, Award, Truck, Sparkles } from "lucide-react";

const values = [
  { icon: Award, title: "Crafted Slowly", desc: "Limited runs, made by ateliers we know by name." },
  { icon: Leaf, title: "Natural Materials", desc: "Cashmere, linen, vegetable-tanned leather. Always." },
  { icon: Truck, title: "Worldwide Shipping", desc: "Complimentary on orders above $200." },
  { icon: Sparkles, title: "Care for Life", desc: "Lifetime repair service on every saved piece." },
];

const Values = () => (
  <section className="border-y border-border">
    <div className="container grid grid-cols-2 md:grid-cols-4">
      {values.map((v, i) => (
        <div key={v.title} className={`p-8 md:p-10 text-center ${i !== 0 ? 'md:border-l border-border' : ''} ${i === 1 || i === 3 ? 'border-l border-border md:border-l' : ''} ${i >= 2 ? 'border-t md:border-t-0 border-border' : ''}`}>
          <v.icon className="h-6 w-6 mx-auto mb-4 text-accent" strokeWidth={1.25} />
          <h3 className="font-serif text-xl mb-2">{v.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Values;
