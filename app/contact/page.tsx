import type { Metadata } from "next";
import { Booking } from "@/components/booking/booking";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <Booking heading="h1" />;
}
