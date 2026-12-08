import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { SITE } from "../../content/site";
import { enquiryOptions, validateContact, type ContactErrors, type ContactValues } from "../../lib/contact";
import { buildMailto, openMailto } from "../../lib/mailto";
import { Button } from "../ui/button";

const field =
  "block h-12 w-full rounded-[var(--radius-control)] border border-ink/25 bg-paper px-4 text-base text-ink placeholder:text-slate/70 focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand aria-[invalid=true]:border-[#b42318]";
const labelClass = "mb-2 block text-sm font-semibold";
const errorClass = "mt-2 text-sm text-[#b42318]";

export function ContactForm() {
  const [params] = useSearchParams();
  const options = enquiryOptions();
  const requested = params.get("enquiry");
  const initialEnquiry = options.some((o) => o.value === requested) ? (requested as string) : "general";

  const [values, setValues] = useState<ContactValues>({ name: "", email: "", organisation: "", enquiry: initialEnquiry, message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof ContactValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setSubmitted(false);
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(found) as (keyof ContactValues)[])[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const topic = options.find((o) => o.value === values.enquiry)?.label ?? "Enquiry";
    const subject = `Website enquiry: ${topic}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.organisation.trim() ? `Organisation: ${values.organisation.trim()}` : null,
      `Enquiry type: ${topic}`,
      "",
      values.message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");
    openMailto(buildMailto(subject, body));
    setSubmitted(true);
  };

  const describedBy = (key: keyof ContactValues) => (errors[key] ? `contact-${key}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="contact-note">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={field}
          />
          {errors.name && (
            <p id="contact-name-error" className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={field}
          />
          {errors.email && (
            <p id="contact-email-error" className={errorClass}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-organisation" className={labelClass}>
            Organisation <span className="font-normal text-slate">(optional)</span>
          </label>
          <input
            id="contact-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            value={values.organisation}
            onChange={set("organisation")}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="contact-enquiry" className={labelClass}>
            What is your enquiry about?
          </label>
          <select id="contact-enquiry" name="enquiry" value={values.enquiry} onChange={set("enquiry")} className={field}>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={set("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={`${field} h-auto py-3`}
        />
        {errors.message && (
          <p id="contact-message-error" className={errorClass}>
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit">Prepare email</Button>
        <p id="contact-note" className="text-sm text-slate">
          This opens a message in your email app, addressed to {SITE.email}. We only receive it when you send it.
        </p>
      </div>

      {submitted && (
        <p role="status" className="rounded-[var(--radius-control)] border border-line bg-mist p-4 text-sm text-ink">
          Your email app should now be open with your message ready to send. If nothing opened, email us directly at{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-deep underline">
            {SITE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
