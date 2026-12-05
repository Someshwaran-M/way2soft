import React from "react";

import PlatformOverview from "../pages/platform/PlatformOverview";
import Features from "../pages/platform/Features";
import HowItWorks from "../pages/platform/HowItWorks";
import HomeCTA from "./HomeCTA";

export default function Platform() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <section id="platform-overview" className="scroll-mt-28">
          <PlatformOverview />
        </section>

        <section id="features" className="scroll-mt-28">
          <Features />
        </section>

        <section id="how-it-works" className="scroll-mt-28">
          <HowItWorks />
        </section>

        <HomeCTA />
      </main>
    </div>
  );
}