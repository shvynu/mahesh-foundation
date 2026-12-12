"use client";
import { ArrowRight } from "lucide-react";
import { useFormSubmit } from "./form-hook";

export function NewsletterForm() {
  const { status, message, submit } = useFormSubmit("newsletter");
  return (
    <form onSubmit={submit} className="w-full max-w-md">
      <label htmlFor="nl-email" className="mb-2 block text-sm font-medium text-white">Newsletter</label>
      <div className="flex gap-2">
        <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className="h-11 min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/50" />
        <button type="submit" disabled={status === "sending"} aria-label="Subscribe" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-navy-950 transition hover:brightness-110 disabled:opacity-60"><ArrowRight className="h-4 w-4" aria-hidden /></button>
      </div>
      <p role="status" aria-live="polite" className={`mt-2 min-h-5 text-xs ${status === "error" ? "text-red-300" : "text-gold-soft"}`}>{message}</p>
    </form>
  );
}
