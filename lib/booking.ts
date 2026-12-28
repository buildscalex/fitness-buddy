export const times = ["Morning", "Afternoon", "Evening"] as const;

export type BookingErrors = Partial<Record<"name" | "phone" | "area" | "goal" | "time", string>>;

/** Turns "+91 98765 43210", "098765 43210" and "9876543210" into ten digits. Empty if it is not an Indian mobile number. */
export function indianMobile(input: string): string {
  if (!/^[\d\s+()-]+$/.test(input)) return "";
  const digits = input.replace(/\D/g, "").replace(/^(?:0091|91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : "";
}

/** Checks the booking form. An empty result means everything is fine. */
export function checkBooking(form: FormData): BookingErrors {
  const value = (key: string) => String(form.get(key) ?? "").trim();
  const errors: BookingErrors = {};
  if (value("name").length < 2) errors.name = "Tell us what to call you.";
  if (!indianMobile(value("phone"))) errors.phone = "Enter a 10-digit mobile number, like 98765\u00a043210.";
  if (value("area").length < 3) errors.area = "Add your area, like Satellite or Maninagar.";
  if (!value("goal")) errors.goal = "Pick a goal. Not sure is fine too.";
  if (!times.some((time) => time === value("time"))) errors.time = "Pick a time of day.";
  return errors;
}
