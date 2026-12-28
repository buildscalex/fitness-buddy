import type { Metadata } from "next";
import { Booking } from "@/components/booking/booking";
import { PageIntro } from "@/components/page-intro";
import { Floors } from "@/components/services-page/floors";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "Services",
  description: "Concept demo. Six kinds of personal training at home in Ahmedabad.",
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageIntro title="Six services. Pick your floor.">Every session happens at your home, with one trainer and a plan made for you. Not sure which one fits? Your buddy helps you choose.</PageIntro>
      <Floors />
      <Booking />
    </PageTransition>
  );
}
