import React, { useEffect } from "react";

import TenantOnboarding from "../pages/applications/TenantOnboarding";
import DocumentManagement from "../pages/applications/DocumentManagement";
import HomeRentalPortal from "../pages/applications/HomeRentalPortal";
import HouseSalesCRM from "../pages/applications/HouseSalesCRM";
import PropertyBidding from "../pages/applications/PropertyBidding";
import HomeCTA from "./HomeCTA";

export default function Applications() {
  useEffect(() => {
    const scrollToSection = () => {
      const id = window.location.hash.replace("#", "");

      if (id) {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }
    };

    scrollToSection();
    window.addEventListener("hashchange", scrollToSection);

    return () => {
      window.removeEventListener("hashchange", scrollToSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <main>
        <section id="tenant-onboarding" className="scroll-mt-28">
          <TenantOnboarding />
        </section>

        <section id="document-management" className="scroll-mt-28">
          <DocumentManagement />
        </section>

        <section id="home-rental-portal" className="scroll-mt-28">
          <HomeRentalPortal />
        </section>

        <section id="house-sales-crm" className="scroll-mt-28">
          <HouseSalesCRM />
        </section>

        <section id="property-bidding" className="scroll-mt-28">
          <PropertyBidding />
        </section>

        <HomeCTA />
      </main>
    </div>
  );
}