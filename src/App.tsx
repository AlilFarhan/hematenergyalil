import { CalculatorSection } from './components/CalculatorSection';
import { EnergyChatbot } from './components/EnergyChatbot';
import { FaqFooterSection } from './components/FaqFooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { RenewableSection } from './components/RenewableSection';
import { TipsSection } from './components/TipsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F7F5] text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <TipsSection />
        <CalculatorSection />
        <RenewableSection />
        <ProductCatalogSection />
      </main>
      <FaqFooterSection />
      <EnergyChatbot />
    </div>
  );
}
