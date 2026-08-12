import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { TrustBar } from './components/sections/TrustBar';
import { JourneySteps } from './components/sections/JourneySteps';
import { PromiseGrid } from './components/sections/PromiseGrid';
import { TierExplainer } from './components/sections/TierExplainer';
import { Ussd } from './components/sections/Ussd';
import { News } from './components/sections/News';
import { Support } from './components/sections/Support';
import { Partners } from './components/sections/Partners';

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-0 z-[100] -translate-y-16 rounded-b-md bg-brand-700 px-4 py-2 text-white transition-transform duration-150 ease-emil-out focus:translate-y-0"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <TrustBar />
        <JourneySteps />
        <PromiseGrid />
        <TierExplainer />
        <Ussd />
        <News />
        <Support />
        <Partners />
      </main>

      <Footer />
    </>
  );
}
