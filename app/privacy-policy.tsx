import { LegalPage } from "@/components/legal-page";
import { PRIVACY_INTRO, PRIVACY_SECTIONS } from "@/lib/legal";

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy Policy" intro={PRIVACY_INTRO} sections={PRIVACY_SECTIONS} />;
}
