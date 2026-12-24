import Hero from "./Hero";
import Problems from "./Problems";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Screenshots from "./Screenshots";
import Plans from "./Plans";
import Differentials from "./Differentials";
import FAQ from "./FAQ";
import Contact from "./Contact";

/**
 * Seções da landing page, compartilhadas por /projetos/barberflow e
 * /solucoes/barberflow. As cores vêm das variáveis --bf-* definidas pela página.
 */
export default function LandingSections({ theme }: { theme?: string }) {
  return (
    <>
      <Hero />
      <Problems />
      <Features />
      <HowItWorks />
      <Screenshots theme={theme} />
      <Plans />
      <Differentials />
      <FAQ />
      <Contact />
    </>
  );
}
