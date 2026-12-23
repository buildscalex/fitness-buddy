import type { StaticImageData } from "next/image";
import loseWeight from "@/assets/room/lose-weight.webp";
import buildMuscle from "@/assets/room/build-muscle.webp";
import yoga from "@/assets/room/yoga.webp";
import senior from "@/assets/room/senior.webp";

export type Goal = { id: string; label: string; text: string; still: StaticImageData; alt: string };

/** The order matches the workout numbers in room-scene.ts. */
export const goals: Goal[] = [
  {
    id: "lose-weight",
    label: "Lose weight",
    text: "Squats, steps and a good sweat. Your buddy sets a pace that suits you.",
    still: loseWeight,
    alt: "A trainer coaching a squat in a purple and lime living room",
  },
  {
    id: "build-muscle",
    label: "Build muscle",
    text: "Strength moves with proper form. Your buddy counts every rep.",
    still: buildMuscle,
    alt: "A trainer coaching an overhead press in a living room",
  },
  {
    id: "yoga",
    label: "Yoga and stretch",
    text: "Slow stretches and steady breathing, in your own quiet space.",
    still: yoga,
    alt: "A trainer guiding a side stretch in a living room",
  },
  {
    id: "senior",
    label: "Senior fitness",
    text: "Gentle chair exercises for strength and balance, at an easy pace.",
    still: senior,
    alt: "A trainer helping someone stand up from a chair in a living room",
  },
];
