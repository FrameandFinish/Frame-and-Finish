/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { ProcessSection } from './components/ProcessSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ServicesSection } from './components/ServicesSection';
import { TrustMetricsBar } from './components/TrustMetricsBar';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#1E2022]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustMetricsBar />
        <ServicesSection />
        <PortfolioShowcase />
        <ProjectEstimator />
        <ProcessSection />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
