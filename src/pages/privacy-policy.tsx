import { LegalPage } from "../components/ui/legal-page";

const sections = [
  {
    title: "Who we are",
    body: `Boltnex Technology Ltd ("Boltnex", "we", "us") is a company registered in England and Wales (company number 16945866), with its registered office at 7 Park Road, London, United Kingdom, SE25 6LA. We are registered with the UK Information Commissioner's Office (registration number ZC159922) and are the data controller for the personal information described in this policy. You can contact us at support@boltnex.com. This policy covers this website and our corporate email. Our products, BQueue and BNutri, have their own privacy information on their own websites.`,
  },
  {
    title: "What information we collect",
    body: `We receive the personal information that you choose to send us, for example by email or by using the Contact form or the "Introduce yourself" button on the Careers page. This may include your name, email address, organisation (if you give one), the subject of your enquiry, and the contents of your message. Our hosting provider also processes some technical information when you visit the website, as described below.`,
  },
  {
    title: "How we collect it",
    body: `The Contact form and the Careers button don't submit data to us over the internet or store it in a database. They open a pre-filled draft in your own email application, addressed to us. We only receive your information if and when you choose to send that email yourself, and it is then held in our email system. This website is hosted by Vercel, which, like most hosting providers, automatically processes technical information such as your IP address, the pages requested, your browser type and the time of the request, in order to deliver and secure the website. We don't use this information to identify you. This website does not use cookies, analytics, or any third-party tracking technology.`,
  },
  {
    title: "Why we process it and our lawful basis",
    body: `We process the information you send us to respond to your enquiry or to hear from you about working with us. Our lawful basis under UK GDPR is legitimate interest (Article 6(1)(f)), specifically our interest in responding to messages you have initiated, and in running a secure website. We do not use the details you send us for marketing, and we do not sell or rent your personal information. We use service providers to operate this website and our email, namely Vercel (hosting) and Zoho Mail (email), and we don't share your information with anyone else except where the law requires it.`,
  },
  {
    title: "How long we keep it",
    body: `We keep emails you send us for no longer than is reasonably necessary to deal with the matter you contacted us about, after which we delete them.`,
  },
  {
    title: "Cookies and tracking",
    body: `This website does not currently set cookies or use analytics, advertising, or tracking scripts of any kind. If that changes in the future, we will update this policy and ask for your consent where required by law before anything is set.`,
  },
  {
    title: "Your rights",
    body: `Under UK GDPR, you have the right to ask us to: confirm what personal data we hold about you; correct inaccurate data; delete your data; restrict or object to our processing; and receive a copy of your data in a portable format. To exercise any of these rights, email support@boltnex.com. If you're unhappy with how we've handled your information, you also have the right to complain to the UK's Information Commissioner's Office (ico.org.uk).`,
  },
  {
    title: "Changes to this policy",
    body: `We may update this policy from time to time, for example if the way we collect or use information changes. The "last updated" date above reflects the most recent revision.`,
  },
];

const PrivacyPolicy = () => (
  <LegalPage title="Privacy Policy" updated="9 December 2026" sections={sections} />
);

export default PrivacyPolicy;
