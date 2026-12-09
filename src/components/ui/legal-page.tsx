import { SITE } from "../../content/site";
import { PageHeader } from "./blocks";
import { Container } from "./section";

/** Shared layout for legal documents. The wording lives in each page's data. */
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { title: string; body: string }[];
}) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} description={`Last updated: ${updated}`} />
      <section className="bg-paper">
        <Container className="py-16 md:py-24">
          <div className="max-w-2xl space-y-10">
            {sections.map(({ title: heading, body }) => (
              <div key={heading}>
                <h2 className="text-xl">{heading}</h2>
                <p className="mt-3 text-slate">{body}</p>
              </div>
            ))}

            <div>
              <h2 className="text-xl">Contact us</h2>
              <p className="mt-3 text-slate">
                {SITE.legalName}
                <br />
                {SITE.company.registeredOffice}
                <br />
                <a href="mailto:support@boltnex.com" className="text-brand-deep underline hover:text-brand">
                  support@boltnex.com
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
