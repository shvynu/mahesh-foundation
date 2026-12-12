import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm, VolunteerForm } from "@/components/forms/forms";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/shared/page-hero";
import { SocialIcons } from "@/components/shared/social-icons";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";

export const metadata = buildMetadata({ page: "contact", path: "/contact" });

export default function ContactPage() {
  const rows = [
    { icon: MapPin, label: "Address", value: contact.address },
    ...contact.phones.map((p) => ({ icon: Phone, label: "Phone", value: p, href: `tel:${p.replace(/\s/g, "")}` })),
    contact.whatsapp && { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp, href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` },
    contact.email && { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s serve together." lead="Write to us, register as a volunteer, or visit." crumbs={[{ name: "Contact", href: "/contact" }]} />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <ul className="space-y-5">
              {rows.map((r) => (
                <li key={r.label} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold"><r.icon className="h-5 w-5" aria-hidden /></span>
                  <span><span className="block text-xs uppercase tracking-widest text-muted-foreground">{r.label}</span>{r.href ? <a href={r.href} className="text-lg hover:text-gold">{r.value}</a> : <span className="text-lg">{r.value}</span>}</span>
                </li>
              ))}
              <li className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold"><Clock className="h-5 w-5" aria-hidden /></span>
                <span><span className="block text-xs uppercase tracking-widest text-muted-foreground">Working hours</span>{contact.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}</span>
              </li>
            </ul>
            <SocialIcons />
            <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe title="Map showing the Foundation location: Dhamtari, Raipur, Chhattisgarh" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full" src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`} />
            </div>
          </div>
          <div className="space-y-12 lg:col-span-7">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-soft md:p-10"><h2 className="mb-6 text-3xl font-semibold">Send a message</h2><ContactForm /></div>
            <div id="volunteer" className="scroll-mt-28 rounded-3xl border border-gold/40 bg-card p-7 shadow-glow md:p-10"><h2 className="text-3xl font-semibold">Volunteer registration</h2><p className="mb-6 mt-2 text-muted-foreground">Tell us how you’d like to help and we’ll reach out before the next programme.</p><VolunteerForm /></div>
          </div>
        </div>
      </section>
      <JsonLd data={faqSchema} />
    </>
  );
}
