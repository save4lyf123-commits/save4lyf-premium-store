import Announcement from "@/components/store/Announcement";
import Header from "@/components/store/Header";
import Hero from "@/components/store/Hero";
import FeaturedProducts from "@/components/store/FeaturedProducts";
import Editorial from "@/components/store/Editorial";
import Categories from "@/components/store/Categories";
import Values from "@/components/store/Values";
import Newsletter from "@/components/store/Newsletter";
import Footer from "@/components/store/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Announcement />
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <Editorial />
        <Categories />
        <Values />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
