import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <PlaceholderPage title="Contact" text="The booking form comes in build step 6. It will be a demo and will not save any details." />;
}
