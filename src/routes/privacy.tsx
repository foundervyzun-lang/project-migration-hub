import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/vyzun/LegalPage";
import { PRIVACY_POLICY } from "@/lib/legal-content";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — VYZUN" },
      { name: "description", content: "How VYZUN collects, uses, protects and deletes your data, and how to exercise your privacy rights." },
      { property: "og:title", content: "Privacy Policy — VYZUN" },
      { property: "og:description", content: "How VYZUN handles your data and your privacy rights." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage {...PRIVACY_POLICY} />;
}
