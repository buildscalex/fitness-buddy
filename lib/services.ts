export const services = [
  { id: "weight-loss", title: "Weight loss", text: "Full-body sessions that get your heart going, set to the fitness you have today." },
  { id: "muscle-strength", title: "Muscle and strength", text: "Build up step by step, with someone watching your form on every rep." },
  { id: "womens-fitness", title: "Women's fitness", text: "Train with a female trainer, in the privacy of your own home." },
  { id: "yoga", title: "Yoga and flexibility", text: "Loosen up, breathe and slow down." },
  { id: "senior-fitness", title: "Senior fitness", text: "Gentle work on balance and strength." },
  { id: "couple-family", title: "Couple and family", text: "One trainer, one living room, everyone moving together." },
] as const;

export type ServiceId = (typeof services)[number]["id"];
