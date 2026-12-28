import type { ServiceId } from "./services";

type Details = { suits: string; includes: string[]; care?: string };

export const serviceDetails: Record<ServiceId, Details> = {
  "weight-loss": {
    suits: "You want to feel lighter and have more energy, without a crash diet or a crowded gym.",
    includes: ["Full-body moves at a pace you can hold", "Short rests, so your heart keeps working", "One small habit to try before next time"],
  },
  "muscle-strength": {
    suits: "You want to get stronger, whether you already lift or have never held a dumbbell.",
    includes: ["Squat, push, pull and lift, done properly", "Form checks on every set", "Small steps up when you're ready"],
  },
  "womens-fitness": {
    suits: "You'd rather train with a woman, at home, in whatever you feel comfortable wearing.",
    includes: ["A female trainer at every visit", "Strength, cardio and core, in the mix you like", "Your pace, with no mirrors and no audience"],
    care: "Pregnant, or had a baby recently? Speak to your doctor first, then tell us before the visit.",
  },
  yoga: {
    suits: "You sit all day, or your back and hips complain every morning.",
    includes: ["Stretches for hips, back and shoulders", "Slow, steady breathing", "A short routine you can do on your own"],
  },
  "senior-fitness": {
    suits: "You, or your parents, want to feel steady on the stairs and get up from a chair with ease.",
    includes: ["Seated and standing exercises", "Balance practice with a hand close by", "Plenty of rest and no rushing"],
    care: "Check with a doctor before starting, and tell us about any medicines or past injuries.",
  },
  "couple-family": {
    suits: "You'd train more often if someone at home did it with you.",
    includes: ["Moves for two, plus easier and harder versions", "One trainer and one time slot for everyone", "A little friendly competition"],
  },
};
