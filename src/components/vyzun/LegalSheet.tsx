import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SUPPORT_EMAIL, supportMailto } from "@/lib/vyzun-links";
import type { LegalDocument } from "@/lib/legal-content";

export function LegalSheet({ document, onClose }: { document: LegalDocument | null; onClose: () => void }) {
  if (!document) return null;
  return (
    <div className="modal-backdrop fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="legal-sheet-title">
      <article className="modal-panel flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-b-none sm:rounded-3xl">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-glass-border px-5 py-4">
          <h2 id="legal-sheet-title" className="font-display text-lg font-semibold">{document.title}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label={`Close ${document.title}`}><X /></Button>
        </header>
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 pb-[calc(env(safe-area-inset-bottom)+2rem)] text-sm leading-relaxed">
          <p className="text-xs text-muted-foreground">Last updated: {document.updated}</p>
          <p>{document.intro}</p>
          {document.sections.map(section => (
            <section key={section.heading} className="space-y-2">
              <h3 className="font-display text-base font-semibold">{section.heading}</h3>
              <div className="space-y-2 text-muted-foreground">{section.body}</div>
            </section>
          ))}
          <section className="glass-surface rounded-2xl p-4">
            <h3 className="font-display text-base font-semibold">Contact</h3>
            <p className="mt-1 text-muted-foreground">Questions or requests: <a href={supportMailto(`VYZUN ${document.title}`)} className="font-semibold text-cyan underline-offset-2 hover:underline">{SUPPORT_EMAIL}</a></p>
          </section>
        </div>
      </article>
    </div>
  );
}
