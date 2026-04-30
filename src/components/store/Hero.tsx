import heroImg from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => (
  <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden">
    <img
      src={heroImg}
      alt="Model in cream cashmere coat"
      width={1600}
      height={1280}
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="relative h-full container flex flex-col justify-end pb-20 md:pb-28">
      <div className="max-w-xl fade-up">
        <p className="eyebrow !text-background/80 mb-6">Atelier Collection — SS26</p>
        <h1 className="font-serif text-5xl md:text-7xl text-background leading-[1.05] mb-8">
          Pieces<br />you save<br /><em className="text-background/90">for life.</em>
        </h1>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" variant="secondary" className="rounded-none px-8 h-12 tracking-widest text-xs uppercase">
            Shop the Collection <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-none px-8 h-12 tracking-widest text-xs uppercase bg-transparent border-background/60 text-background hover:bg-background hover:text-foreground">
            Discover the House
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
