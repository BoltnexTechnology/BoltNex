import { SITE } from "../content/site";

export function buildMailto(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Opens the visitor's own email application with a prepared message.
 * Nothing is sent to or stored by this website. Kept as a function so tests can
 * replace it.
 */
export function openMailto(url: string): void {
  window.location.href = url;
}
