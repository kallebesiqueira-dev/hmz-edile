import { PrivacyContent } from "@/components/LegalPages";
import { BUSINESS } from "@/lib/contact";

export const metadata = {
  title: `Privacy · ${BUSINESS.legalName}`,
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
