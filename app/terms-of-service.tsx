import { LegalPage } from "@/components/legal-page";
import { TERMS_INTRO, TERMS_SECTIONS } from "@/lib/legal";

export default function TermsOfService() {
  return <LegalPage title="Terms and Conditions" intro={TERMS_INTRO} sections={TERMS_SECTIONS} />;
}
