import { Booking } from "@/components/booking/booking";
import { WalkIn } from "@/components/home/walk-in";
import { HowItWorks } from "@/components/how-it-works/how-it-works";
import { Services } from "@/components/services/services";
import { Plans } from "@/components/plans/plans";
import { Questions } from "@/components/questions/questions";
import { Session } from "@/components/session/session";
import { TextStrip } from "@/components/text-strip/text-strip";
import { Trainers } from "@/components/trainers/trainers";
import { PageTransition } from "@/components/page-transition";

export default function HomePage() {
  return (
    <PageTransition>
      <WalkIn />
      <HowItWorks />
      <TextStrip />
      <Services />
      <Session />
      <Trainers />
      <Plans />
      <Questions />
      <Booking />
    </PageTransition>
  );
}
