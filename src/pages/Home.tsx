import { Hero } from '../components/sections/Hero';
import { CommunityStrip } from '../components/sections/CommunityStrip';
import { TrustBar } from '../components/sections/TrustBar';
import { JourneySteps } from '../components/sections/JourneySteps';
import { PromiseGrid } from '../components/sections/PromiseGrid';
import { TierExplainer } from '../components/sections/TierExplainer';
import { Ussd } from '../components/sections/Ussd';
import { News } from '../components/sections/News';
import { Partners } from '../components/sections/Partners';
import { ScrollProgress } from '../components/ui/ScrollProgress';
import { PageBackground } from '../components/ui/PageBackground';

export default function Home() {
  return (
    <div className="relative">
      <PageBackground />
      <ScrollProgress />
      <Hero />
      <CommunityStrip />
      <TrustBar />
      <Partners />
      <JourneySteps />
      <PromiseGrid />
      <TierExplainer />
      <Ussd />
      <News />
    </div>
  );
}
