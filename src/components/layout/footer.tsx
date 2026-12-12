import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, navigation, site } from "@/lib/site";
import { SocialIcons } from "@/components/shared/social-icons";
import { NewsletterForm } from "./footer-newsletter";
import { VisitorCounter } from "./visitor-counter";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="gold-rule" />
      <div className="container grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl text-white">{site.name}</p>
          <p className="font-hindi mt-1 text-gold-soft">{site.taglineHi}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.description}</p>
          <SocialIcons className="mt-6 text-white" />
        </div>
        <nav aria-label="Quick links" className="md:col-span-2">
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h2>
          <ul className="space-y-2.5 text-sm">
            {navigation.footerQuick.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold-soft">{l.label}</Link></li>)}
          </ul>
        </nav>
        <div className="md:col-span-5">
          <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-white">Stay in touch</h2>
          <ul className="mb-6 space-y-2 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden />{contact.address}</li>
            {contact.phones.map((p) => <li key={p} className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden /><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>)}
            {contact.email && <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" aria-hidden /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
          </ul>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/60 md:flex-row md:items-center">
          <p>© {year} {site.name}. All rights reserved.</p>
          <VisitorCounter />
          <ul className="flex gap-5">
            {navigation.legal.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold-soft">{l.label}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
