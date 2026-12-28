import type { Metadata } from "next";
import { Booking } from "@/components/booking/booking";
import { LobbyBoard } from "@/components/contact/lobby-board";
import { Questions } from "@/components/questions/questions";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "Contact",
  description: "Concept demo. Book a free first training session at home in Ahmedabad.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <Booking heading="h1" />
      <LobbyBoard />
      <Questions />
    </PageTransition>
  );
}
