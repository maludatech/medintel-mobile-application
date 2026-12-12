export interface LegalSection {
  title: string;
  content: string;
}

export const PRIVACY_INTRO =
  "Welcome to MedIntel’s Privacy Policy. This policy explains how we collect, use, and protect your data on our AI-powered health prediction platform. By using our services, you agree to the practices outlined here. If you disagree, please discontinue use.";

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "1. Information We Collect",
    content:
      "We collect personal and health-related data you provide, such as symptoms, age, and medical history, to generate AI-based predictions and improve our platform. This includes data entered during account creation and usage.",
  },
  {
    title: "2. How We Use Your Data",
    content:
      "• To deliver personalized health predictions.\n• To enhance platform accuracy and user experience.\n• To comply with legal and regulatory requirements.",
  },
  {
    title: "3. Data Security",
    content:
      "Your data is encrypted and stored securely using industry-standard practices. We implement measures to protect against unauthorized access, loss, or misuse.",
  },
  {
    title: "4. Data Sharing",
    content:
      "We do not sell or share your data with third parties except as required by law or with your explicit consent for specific purposes outlined in our Terms.",
  },
  {
    title: "5. Your Rights",
    content:
      "• You can request access to, correction of, or deletion of your data.\n• You may opt out of non-essential data processing by contacting support.\n• See our Terms for more details on exercising these rights.",
  },
  {
    title: "6. Device Storage and Tracking",
    content:
      "The app stores your session securely on your device so you stay signed in. You can remove it at any time by signing out.",
  },
  {
    title: "7. Changes to This Policy",
    content:
      "We may update this Privacy Policy periodically. Changes will be communicated in-app or via email, and continued use signifies acceptance.",
  },
  {
    title: "8. Contact Us",
    content: "For questions or concerns, reach us at: support@medintel.com",
  },
];

export const TERMS_INTRO =
  "Welcome to MedIntel. These Terms and Conditions govern your use of our AI-powered health prediction platform. By creating an account or using our services, you confirm that you have read, understood, and agreed to these Terms. If you do not agree, please discontinue use.";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "1. Purpose of the App",
    content:
      "MedIntel uses artificial intelligence to provide health-related predictions, trends, and recommendations based on the data you enter. Our services are for informational purposes only and should not be considered medical advice, diagnosis, or treatment. Always consult a licensed medical professional before making health decisions.",
  },
  {
    title: "2. Eligibility & Account Responsibility",
    content:
      "• You must be at least 18 years old to use this app.\n• You agree to provide accurate, up-to-date, and complete information when creating an account and during usage.\n• You are responsible for maintaining the confidentiality of your login details and any activity under your account.",
  },
  {
    title: "3. Data Collection & Privacy",
    content:
      "We collect personal and health-related data you provide in order to:\n• Generate AI-based predictions.\n• Improve platform accuracy and user experience.\n• Maintain compliance with applicable laws.\nYour data is stored securely and will never be sold to third parties. See our Privacy Policy for full details.",
  },
  {
    title: "4. Acceptable Use",
    content:
      "You agree not to:\n• Share false or misleading information.\n• Use the app for any illegal or harmful purposes.\n• Attempt to reverse engineer, hack, or damage the platform.",
  },
  {
    title: "5. Limitation of Liability",
    content:
      "We make no guarantees regarding the accuracy, completeness, or reliability of predictions. You acknowledge that:\n• AI results are probabilistic, not certain.\n• We are not liable for medical or lifestyle decisions made based on the app's outputs.\n• Use of this platform is at your own risk.",
  },
  {
    title: "6. Modifications",
    content:
      "We may update these Terms, our features, or our pricing at any time. Updates will be communicated in-app or via email. Continued use after changes means you accept the updated Terms.",
  },
  {
    title: "7. Termination",
    content:
      "We reserve the right to suspend or delete accounts that violate these Terms without prior notice.",
  },
  {
    title: "8. Contact Us",
    content: "If you have questions or concerns, reach us at: support@medintel.com",
  },
];
