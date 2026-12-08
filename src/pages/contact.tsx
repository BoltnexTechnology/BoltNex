import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "../content/site";
import { ContactForm } from "../components/contact/contact-form";
import { PageHeader } from "../components/ui/blocks";
import { Container } from "../components/ui/section";

const DETAILS = [
  { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { Icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { Icon: MapPin, label: "Location", value: SITE.location, href: undefined },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build a better future."
        description="We welcome conversations with businesses, potential partners and individuals who share our interest in building meaningful technology."
      />
      <section className="bg-paper">
        <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="text-2xl">Get in touch</h2>
            <ul className="mt-8 space-y-6">
              {DETAILS.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-line text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">{label}</p>
                    {href ? (
                      <a href={href} className="text-lg hover:text-brand">
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line p-6 md:p-10">
            <h2 className="mb-8 text-2xl">Send us a message</h2>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
