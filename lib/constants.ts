export const APP_NAME = process.env.EXPO_PUBLIC_APP_NAME || "MedIntel";
export const BACKEND_URL =
  process.env.EXPO_PUBLIC_BACKEND_URL || "https://medintel-web-app.vercel.app";

export type Option = { value: string; label: string };

export const bloodGroupOptions: Option[] = [
  "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
].map((v) => ({ value: v, label: v }));

export const genotypeOptions: Option[] = ["AA", "AS", "SS", "AC", "SC"].map(
  (v) => ({ value: v, label: v }),
);

export const genderOptions: Option[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

export const booleanOptions: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export const exerciseLevelOptions: Option[] = [
  { value: "none", label: "None" },
  { value: "light", label: "Light" },
  { value: "moderate", label: "Moderate" },
  { value: "heavy", label: "Heavy" },
];

export const dietTypeOptions: Option[] = [
  { value: "balanced", label: "Balanced" },
  { value: "high-protein", label: "High Protein" },
  { value: "low-carb", label: "Low Carb" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "keto", label: "Keto" },
];

export const SYMPTOM_LIST = [
  "fever",
  "cough",
  "headache",
  "fatigue",
  "chills",
  "loss_of_taste",
  "shortness_of_breath",
  "sore_throat",
  "nausea",
  "body_ache",
];

export const durationOptions: Option[] = [
  { value: "hours", label: "Hours" },
  { value: "days", label: "Days" },
  { value: "weeks", label: "Weeks" },
];

export const severityOptions: Option[] = [
  { value: "mild", label: "Mild" },
  { value: "moderate", label: "Moderate" },
  { value: "severe", label: "Severe" },
];

export const healthTips = [
  "Drink at least 2L of water daily to stay hydrated.",
  "Take a 10-minute walk after meals to improve digestion.",
  "Eat more leafy greens for heart health.",
  "Get 7–8 hours of sleep for proper recovery.",
  "Reduce processed sugar intake to lower diabetes risk.",
  "Stretch for 5 minutes every morning to improve circulation.",
  "Limit screen time before bed to boost sleep quality.",
  "Wash your hands frequently to prevent infections.",
  "Maintain a balanced diet with proteins, carbs, and healthy fats.",
  "Schedule regular health check-ups for early detection.",
];
