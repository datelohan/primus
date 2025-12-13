import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { FeaturesSection } from '@/components/features-section';
import { CategoriesSection } from '@/components/categories-section';
import { ProductsGrid } from '@/components/products-grid';
import { Footer } from '@/components/footer';

export function HomePage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CategoriesSection />
        <ProductsGrid />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
