"use client";
import { FileText, X } from "lucide-react";
import { useState } from "react";

/** Inline PDF viewer using the browser's built-in renderer. Falls back to a download link. */
export function PdfViewer({ file, title }: { file: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="inline-flex items-center gap-2 text-sm font-medium text-gold">{open ? <X className="h-4 w-4" /> : <FileText className="h-4 w-4" />}{open ? "Close viewer" : "View PDF"}</button>
      {open && (
        <object data={file} type="application/pdf" aria-label={title} className="mt-4 h-[70vh] w-full rounded-2xl border border-border">
          <p className="p-6 text-sm">Your browser cannot display PDFs. <a href={file} className="text-gold underline">Download {title}</a>.</p>
        </object>
      )}
    </div>
  );
}
