import { HeroSection } from '../components/HeroSection';
import { CapabilityReelStage } from '../components/stages/CapabilityReelStage';
import { NeuralCanvasStage } from '../components/stages/NeuralCanvasStage';
import { WorkShowcaseStage } from '../components/stages/WorkShowcaseStage';
import { ParallaxMosaicStage } from '../components/stages/ParallaxMosaicStage';
import { ClosingCtaStage } from '../components/stages/ClosingCtaStage';

/**
 * Scroll-driven Home experience organized into 6 cinematic stages:
 * 1. Hero Showcase (parallax portrait exit)
 * 2. 3D Rotating Capability Reel
 * 3. Neural Particle Canvas + Kinetic Scroll Words
 * 4. Selected Work Parallax Showcase
 * 5. Multi-Depth Parallax Mosaic
 * 6. Closing Radiant CTA Stage
 */
export function Home() {
  return (
    <>
      <HeroSection />
      <CapabilityReelStage />
      <NeuralCanvasStage />
      <WorkShowcaseStage />
      <ParallaxMosaicStage />
      <ClosingCtaStage />
    </>
  );
}
