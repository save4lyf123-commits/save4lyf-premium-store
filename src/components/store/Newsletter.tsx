import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Newsletter = () => (
  <section className="bg-foreground text-background">
    <div className="container py-24 md:py-32 text-center max-w-2xl">
      <p className="eyebrow !text-background/70 mb-5">The Letter</p>
      <h2 className="font-serif text-4xl md:text-5xl mb-5">Saved, in your inbox.</h2>
      <p className="text-background/70 mb-10 leading-relaxed">
        Quiet dispatches on new arrivals, atelier stories, and members-only previews.
      </p>
      <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <Input
          type="email"
          required
          placeholder="Your email address"
          className="h-12 rounded-none bg-transparent border-background/30 text-background placeholder:text-background/50 focus-visible:ring-0 focus-visible:border-background"
        />
        <Button type="submit" variant="secondary" className="h-12 rounded-none px-8 tracking-widest text-xs uppercase">
          Subscribe
        </Button>
      </form>
    </div>
  </section>
);

export default Newsletter;
