"use client";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { useFormSubmit, type FormKind } from "@/components/layout/form-hook";
import site from "@/config/site.json";

function Status({ status, message }: { status: string; message: string }) {
  return <p role="status" aria-live="polite" className={`min-h-6 text-sm ${status === "error" ? "text-red-600 dark:text-red-400" : "text-gold"}`}>{message}</p>;
}

/** Hidden honeypot: real users never fill it; bots usually do. */
const Honeypot = () => (
  <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
);

function Shell({ kind, children, cta }: { kind: FormKind; children: React.ReactNode; cta: string }) {
  const { status, message, submit } = useFormSubmit(kind);
  return (
    <form onSubmit={submit} className="relative space-y-5" noValidate={false}>
      <Honeypot />
      {children}
      <div className="flex items-center gap-4">
        <Button type="submit" variant="primary" size="lg" disabled={status === "sending"}>{status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}{cta}</Button>
        <Status status={status} message={message} />
      </div>
    </form>
  );
}

export function ContactForm() {
  return (
    <Shell kind="contact" cta="Send message">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="c-name">Full name</Label><Input id="c-name" name="name" required autoComplete="name" /></div>
        <div><Label htmlFor="c-email">Email</Label><Input id="c-email" name="email" type="email" required autoComplete="email" /></div>
      </div>
      <div><Label htmlFor="c-subject">Subject</Label><Input id="c-subject" name="subject" /></div>
      <div><Label htmlFor="c-message">Message</Label><Textarea id="c-message" name="message" required /></div>
    </Shell>
  );
}

export function VolunteerForm() {
  return (
    <Shell kind="volunteer" cta="Register as volunteer">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label htmlFor="v-name">Full name</Label><Input id="v-name" name="name" required autoComplete="name" /></div>
        <div><Label htmlFor="v-phone">Phone / WhatsApp</Label><Input id="v-phone" name="phone" type="tel" required autoComplete="tel" /></div>
        <div><Label htmlFor="v-email">Email (optional)</Label><Input id="v-email" name="email" type="email" autoComplete="email" /></div>
        <div><Label htmlFor="v-city">Village / city</Label><Input id="v-city" name="city" autoComplete="address-level2" /></div>
      </div>
      <div>
        <Label htmlFor="v-interest">I would like to help with</Label>
        <select id="v-interest" name="interest" required defaultValue="" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm">
          <option value="" disabled>Select an area</option>
          {site.volunteerInterests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>
      <div><Label htmlFor="v-message">Anything else? (optional)</Label><Textarea id="v-message" name="message" className="min-h-24" /></div>
    </Shell>
  );
}
