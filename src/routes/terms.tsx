import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/vyzun/LegalPage";
import { TERMS_OF_SERVICE } from "@/lib/legal-content";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — VYZUN" },
      { name: "description", content: "The rules for using VYZUN: eligibility, your content, community safety, purchases and account deletion." },
      { property: "og:title", content: "Terms of Service — VYZUN" },
      { property: "og:description", content: "The rules for using VYZUN." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage {...TERMS_OF_SERVICE} />;
}
