import { Heart } from "lucide-react";

interface Props {
  image: string;
  name: string;
  price: string;
  tag?: string;
}

const ProductCard = ({ image, name, price, tag }: Props) => (
  <article className="product-card group cursor-pointer">
    <div className="relative aspect-[4/5] overflow-hidden bg-muted mb-5">
      <img src={image} alt={name} loading="lazy" className="product-card-img absolute inset-0 h-full w-full object-cover" />
      {tag && (
        <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-foreground eyebrow px-3 py-1.5">
          {tag}
        </span>
      )}
      <button aria-label="Save" className="absolute top-4 right-4 h-9 w-9 bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:text-accent">
        <Heart className="h-4 w-4" />
      </button>
      <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
        <button className="w-full bg-foreground text-background py-3 eyebrow !text-background hover:bg-accent hover:text-accent-foreground transition-colors">
          Quick Add
        </button>
      </div>
    </div>
    <div className="flex items-start justify-between gap-3">
      <h3 className="font-serif text-lg leading-tight">{name}</h3>
      <span className="text-sm tabular-nums whitespace-nowrap">{price}</span>
    </div>
  </article>
);

export default ProductCard;
