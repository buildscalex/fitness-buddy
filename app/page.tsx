import { WalkIn } from "@/components/home/walk-in";
import { HowItWorks } from "@/components/how-it-works/how-it-works";
import { Services } from "@/components/services/services";
import { Session } from "@/components/session/session";
import { TextStrip } from "@/components/text-strip/text-strip";
import { Trainers } from "@/components/trainers/trainers";

export default function HomePage() {
  return (
    <>
      <WalkIn />
      <HowItWorks />
      <TextStrip />
      <Services />
      <Session />
      <Trainers />
    </>
  );
}
