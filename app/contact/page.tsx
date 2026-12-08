import type { Metadata } from "next";

import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactInformation from "@/components/contact/ContactInformation";
import BusinessHours from "@/components/contact/BusinessHours";
import OfficeLocation from "@/components/contact/OfficeLocation";
import FAQ from "@/components/contact/FAQ";
import ContactCTA from "@/components/contact/ContactCTA";

export const metadata: Metadata = {
  title: "Contact Vrinda AI Labs",
  description:
    "Contact Vrinda AI Labs to discuss AI solutions, intelligent automation, enterprise software, digital transformation, and custom technology requirements.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <ContactForm />

      <ContactInformation />

      <BusinessHours />

      <OfficeLocation />

      <FAQ />

      <ContactCTA />
    </main>
  );
}