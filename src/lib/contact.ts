import { getPublishedProducts } from "../content/products";

export interface ContactValues {
  name: string;
  email: string;
  organisation: string;
  enquiry: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

/** Enquiry topics. Product topics come from the product configuration. */
export function enquiryOptions() {
  return [
    { value: "general", label: "General enquiry" },
    { value: "partnership", label: "Partnership" },
    ...getPublishedProducts().map((p) => ({ value: p.slug, label: p.name })),
    { value: "other", label: "Something else" },
  ];
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address, like name@example.com.";
  if (!values.message.trim()) errors.message = "Tell us how we can help.";
  return errors;
}
