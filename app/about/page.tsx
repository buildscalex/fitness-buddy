import type { Metadata } from "next";
import Image from "next/image";
import about from "@/assets/about.webp";
import { Locks } from "@/components/about/locks";
import { Booking } from "@/components/booking/booking";
import { PageIntro } from "@/components/page-intro";
import { Trainers } from "@/components/trainers/trainers";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "About",
  description: "Concept demo. Why Fitness Buddy brings personal training to homes in Ahmedabad.",
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageIntro title="Getting to the gym was the hard part." className="pb-[clamp(180px,24vw,340px)]!">
        So Fitness Buddy skips it. The trainer comes to you.
      </PageIntro>
      <section className="gutter relative flow-root bg-white" aria-labelledby="idea-title">
        <div className="mx-auto max-w-[1240px]">
          <Image
            src={about}
            alt="Two trainers in purple t-shirts walk through an apartment building's gate with their bags and a yoga mat"
            placeholder="blur"
            preload
            sizes="(max-width: 1300px) 94vw, 1240px"
            className="mt-[calc(clamp(130px,19vw,270px)*-1)] h-[clamp(250px,50vw,640px)] w-full rounded-panel object-cover object-[78%_60%]"
          />
          <div className="grid gap-x-16 gap-y-6 pt-[clamp(40px,6vw,80px)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
            <h2 id="idea-title" className="max-w-[11ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
              Fitness comes home.
            </h2>
            <div className="max-w-[56ch] space-y-5 text-lead leading-[1.5]">
              <p>Traffic on S.G. Highway. A queue for the one good machine. A long day that ends with &ldquo;I&rsquo;ll go tomorrow&rdquo;.</p>
              <p>Most people don&rsquo;t quit exercise. They quit everything around it. Take that away, and what&rsquo;s left is an hour, a mat and someone who shows up for you.</p>
              <p>That&rsquo;s the buddy part. A trainer who remembers your bad knee, laughs at your excuses and still gets you moving.</p>
            </div>
          </div>
        </div>
      </section>
      <Locks />
      <Trainers />
      <Booking />
    </PageTransition>
  );
}
