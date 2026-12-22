import { CookieContent } from "@/components/LegalPages";
import { BUSINESS } from "@/lib/contact";

export const metadata = {
  title: `Cookie · ${BUSINESS.legalName}`,
};

export default function CookiePage() {
  return <CookieContent />;
}
