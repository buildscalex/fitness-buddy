import type { ComponentType } from "react";
import type { StaticImageData } from "next/image";
import coupleFamily from "@/assets/services/couple-family.webp";
import muscleStrength from "@/assets/services/muscle-strength.webp";
import seniorFitness from "@/assets/services/senior-fitness.webp";
import weightLoss from "@/assets/services/weight-loss.webp";
import womensFitness from "@/assets/services/womens-fitness.webp";
import yoga from "@/assets/services/yoga.webp";
import type { ServiceId } from "@/lib/services";
import { ChairIcon, CoupleIcon, DumbbellIcon, ScaleIcon, WomanIcon, YogaIcon } from "./service-icons";

export const icons: Record<ServiceId, ComponentType> = {
  "weight-loss": ScaleIcon,
  "muscle-strength": DumbbellIcon,
  "womens-fitness": WomanIcon,
  yoga: YogaIcon,
  "senior-fitness": ChairIcon,
  "couple-family": CoupleIcon,
};

/** AI-made example pictures. They do not show real trainers or clients. */
export const photos: Record<ServiceId, StaticImageData> = {
  "weight-loss": weightLoss,
  "muscle-strength": muscleStrength,
  "womens-fitness": womensFitness,
  yoga,
  "senior-fitness": seniorFitness,
  "couple-family": coupleFamily,
};
