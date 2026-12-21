import { Suspense } from "react";
import { HomePage } from "@/components/home-page";
import { LanguageProvider } from "@/components/language-provider";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#030913]" />}>
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>
    </Suspense>
  );
}
