import { LegalPage } from "../components/ui/legal-page";

const sections = [
  {
    title: "Who we are",
    body: `This website is operated by Boltnex Technology Ltd ("Boltnex", "we", "us"), a company registered in England and Wales (company number 16945866), with its registered office at 7 Park Road, London, United Kingdom, SE25 6LA. By using this website, you agree to these terms. If you don't agree with them, please don't use the site.`,
  },
  {
    title: "Using this website",
    body: `This website is provided for general information about Boltnex Technology and our products, BQueue and BNutri. BQueue and BNutri are provided through their own websites, which have their own terms and privacy information; these terms apply only to this website. You may view, download and print pages from the site for your own personal, non-commercial reference. You may not republish, sell, or otherwise use any content from this site for commercial purposes without our prior written permission.`,
  },
  {
    title: "Intellectual property",
    body: `Unless otherwise stated, the Boltnex, BQueue and BNutri names and logos, and all text, design and content on this website, are owned by Boltnex Technology Ltd or used with permission. Nothing on this site grants you any licence or right to use our names, logos, branding or content, other than as set out in these terms.`,
  },
  {
    title: "Accuracy of information",
    body: `We try to keep the information on this website accurate and up to date, but we make no warranties or guarantees, express or implied, about its completeness, accuracy or suitability for any purpose. Details about our products, including features and availability, may change as they develop. Nothing on this site constitutes professional, legal or financial advice.`,
  },
  {
    title: "Acceptable use",
    body: `You agree not to misuse this website. For example, don't attempt to gain unauthorised access to it, introduce viruses or other malicious code, scrape content at scale, or use it in any way that could damage, disable or impair the site or interfere with anyone else's use of it.`,
  },
  {
    title: "Third-party links",
    body: `This website may link to third-party sites, such as our product websites and social media profiles. We don't control those sites and aren't responsible for their content or practices. Visiting a linked site is at your own risk and subject to that site's own terms.`,
  },
  {
    title: "Liability",
    body: `We provide this website on an "as is" basis and, to the extent permitted by law, exclude liability for any loss or damage arising from your use of it. This doesn't affect any liability we can't exclude or limit under English law, such as for fraud or death or personal injury caused by our negligence.`,
  },
  {
    title: "Governing law",
    body: `These terms are governed by the laws of England and Wales, and any dispute relating to this website will be subject to the exclusive jurisdiction of the courts of England and Wales.`,
  },
  {
    title: "Changes to these terms",
    body: `We may update these terms from time to time, for example as the website or our products change. The "last updated" date above reflects the most recent revision.`,
  },
];

const TermsOfUse = () => (
  <LegalPage title="Terms of Website Use" updated="9 December 2026" sections={sections} />
);

export default TermsOfUse;
