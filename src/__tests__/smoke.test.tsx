import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { MemoryRouter } from "react-router-dom";

vi.mock("../lib/mailto", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/mailto")>()),
  openMailto: vi.fn(),
}));

import App from "../App";
import { openMailto } from "../lib/mailto";
import { notFoundRoute, routes } from "../routes";

beforeAll(async () => {
  // Same preloading the real entry point performs before hydrating.
  await Promise.all([...routes, notFoundRoute].map((r) => r.page.preload()));
});

beforeEach(() => vi.mocked(openMailto).mockClear());

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

const h1 = () => screen.getByRole("heading", { level: 1 });
const expectH1 = (text: string) => waitFor(() => expect(h1()).toHaveTextContent(text));

describe("homepage", () => {
  it("shows the approved hero and portfolio", () => {
    renderAt("/");
    expect(h1()).toHaveTextContent("Building technology for a better everyday.");
    expect(screen.getByRole("heading", { level: 2, name: "Different challenges. One ambition." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Technology with purpose." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Building beyond boundaries." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Let's build a better future." })).toBeInTheDocument();
  });

  it("links the portfolio cards to the internal product pages", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: /Explore BQueue/ })).toHaveAttribute("href", "/products/bqueue");
    expect(screen.getByRole("link", { name: /Discover BNutri/ })).toHaveAttribute("href", "/products/bnutri");
  });

  it("shows the verified lifecycle status of each product", () => {
    renderAt("/");
    expect(screen.getAllByText("Preparing for private beta").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Available").length).toBeGreaterThan(0);
  });

  it("has a primary navigation with the approved items and CTA", () => {
    renderAt("/");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getAllByRole("link").map((l) => l.textContent)).toEqual(["Products", "About", "Innovation", "Contact"]);
    expect(screen.getAllByRole("link", { name: "Explore our products" })[0]).toHaveAttribute("href", "/#products");
  });
});

describe("navigation journey", () => {
  // One navigation per render: jsdom cannot flush repeated router transitions
  // reliably. Multi-step journeys are verified in a real browser instead.
  it.each([
    ["About", "An independent technology company building its own products."],
    ["Innovation", "How we build technology."],
    ["Contact", "Let's build a better future."],
  ])("header link %s opens its page", async (label, heading) => {
    const user = userEvent.setup();
    renderAt("/");
    await user.click(within(screen.getByRole("navigation", { name: "Main" })).getByRole("link", { name: label }));
    await expectH1(heading);
  });

  it("reaches a product page from the portfolio", async () => {
    const user = userEvent.setup();
    renderAt("/");
    await user.click(screen.getByRole("link", { name: /Explore BQueue/ }));
    await expectH1("BQueue");
  });

  it("reaches a product page from the hero tile", async () => {
    const user = userEvent.setup();
    renderAt("/");
    const tile = screen.getAllByRole("link").find((l) => l.getAttribute("href") === "/products/bnutri" && l.textContent?.includes("AI-powered"));
    await user.click(tile!);
    await expectH1("BNutri");
  });

  it("keeps Careers in the footer only", () => {
    renderAt("/");
    expect(within(screen.getByRole("navigation", { name: "Main" })).queryByText("Careers")).not.toBeInTheDocument();
    expect(within(screen.getByRole("navigation", { name: "Company" })).getByRole("link", { name: "Careers" })).toHaveAttribute("href", "/careers");
  });

  it("shows the legal registration details in the footer", () => {
    renderAt("/");
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent("Company No. 16945866");
    expect(footer).toHaveTextContent("England and Wales");
    expect(footer).toHaveTextContent("support@boltnex.com");
    expect(footer).toHaveTextContent("Registered office: London, United Kingdom");
    expect(footer).not.toHaveTextContent("Park Road");
    expect(footer).not.toHaveTextContent("ZC159922");
  });

  it("shows the full company details on the About page", async () => {
    renderAt("/about");
    await screen.findByRole("heading", { level: 1 });
    const main = screen.getByRole("main");
    expect(main).toHaveTextContent("16945866");
    expect(main).toHaveTextContent("7 Park Road, London, United Kingdom, SE25 6LA");
    expect(main).not.toHaveTextContent("ZC159922");
  });
});

describe("existing legal pages", () => {
  it.each(["/privacy-policy", "/terms-of-use"])("%s carries the verified company details", async (path) => {
    renderAt(path);
    await screen.findByRole("heading", { level: 1 });
    const main = screen.getByRole("main");
    expect(main).toHaveTextContent("16945866");
    expect(main).toHaveTextContent("7 Park Road, London, United Kingdom, SE25 6LA");
    expect(main).toHaveTextContent("support@boltnex.com");
  });

  it("privacy policy matches the actual site: mailto forms, no cookies, named providers, ICO number", async () => {
    renderAt("/privacy-policy");
    await screen.findByRole("heading", { level: 1 });
    const text = screen.getByRole("main").textContent ?? "";
    expect(text).toContain("ZC159922");
    expect(text).toContain("Vercel");
    expect(text).toContain("Zoho Mail");
    expect(text).toMatch(/Contact form and the Careers button/);
    expect(text).not.toMatch(/speculative careers application|business type|Contact and Careers forms/);
    expect(text).not.toMatch(/share your personal information with third parties/);
  });

  it.each(["/privacy-policy", "/terms-of-use"])("%s makes no unverified transfer, processor or compliance claims", async (path) => {
    renderAt(path);
    await screen.findByRole("heading", { level: 1 });
    const text = screen.getByRole("main").textContent ?? "";
    expect(text).not.toMatch(/international transfer|standard contractual|data processing agreement|adequacy|data centre|fully compliant|registered trade ?mark|Cloudflare/i);
  });

  it("terms describe both products and not just BQueue", async () => {
    renderAt("/terms-of-use");
    await screen.findByRole("heading", { level: 1 });
    expect(screen.getByRole("main")).toHaveTextContent("our products, BQueue and BNutri");
  });
});

describe("legacy URLs and 404", () => {
  it.each([
    ["/aboutUs", "An independent technology company building its own products."],
    ["/contactUs", "Let's build a better future."],
    ["/bqueue", "BQueue"],
  ])("redirects %s", (path, heading) => {
    renderAt(path);
    expect(h1()).toHaveTextContent(heading);
  });

  it("renders a not-found page for unknown URLs", () => {
    renderAt("/definitely-not-a-page");
    expect(h1()).toHaveTextContent("This page could not be found.");
  });
});

describe("about page", () => {
  it("uses the founder-approved narrative, mission, vision and approach", () => {
    renderAt("/about");
    expect(screen.getByText(/founded on a simple belief/)).toBeInTheDocument();
    expect(screen.getByText(/uncertainty of waiting for services/)).toBeInTheDocument();
    expect(screen.getByText(/building technology with purpose/)).toBeInTheDocument();
    expect(screen.getByText(/To create accessible, intelligent digital products/)).toBeInTheDocument();
    expect(screen.getByText(/To become a globally recognised technology company building/)).toBeInTheDocument();
    expect(screen.getByText(/We identify problems worth solving/)).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("small frictions");
  });
});

describe("product pages and external links", () => {
  it("BQueue links to the official site, safely, and says so", () => {
    renderAt("/products/bqueue");
    const visit = screen.getByRole("link", { name: /Visit BQueue/ });
    expect(visit).toHaveAttribute("href", "https://bqueue.com");
    expect(visit).toHaveAttribute("target", "_blank");
    expect(visit.getAttribute("rel")).toContain("noopener");
    expect(visit).toHaveAccessibleName(/opens bqueue\.com in a new tab/);
    expect(screen.getByText(/You will leave the Boltnex website/)).toBeInTheDocument();
    expect(screen.getByText("Barbers and salons")).toBeInTheDocument();
    expect(screen.getByText("Clinics")).toBeInTheDocument();
    expect(screen.getByText("Available")).toBeInTheDocument();
  });

  it("BNutri is presented as preparing for private beta, with the verified links", () => {
    renderAt("/products/bnutri");
    expect(h1()).toHaveTextContent("BNutri");
    expect(screen.getByText("Making everyday nutrition simpler.")).toBeInTheDocument();
    expect(screen.getByText("Preparing for private beta")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Visit BNutri/ })).toHaveAttribute("href", "https://bnutri.app");
    expect(screen.getByRole("link", { name: /Join the waitlist/ })).toHaveAttribute("href", "https://bnutri.app/#join");
    expect(screen.getByText(/not currently accepting private beta participants/)).toBeInTheDocument();
    expect(screen.getByText(/not medical advice/)).toBeInTheDocument();
  });

  it("does not render empty screenshot placeholders when no assets exist", () => {
    renderAt("/products/bnutri");
    expect(document.querySelectorAll("main img")).toHaveLength(0);
  });
});

describe("contact journey", () => {
  it("validates required fields and does not open an email", async () => {
    const user = userEvent.setup();
    renderAt("/contact");
    await user.click(screen.getByRole("button", { name: "Prepare email" }));
    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter your email address.")).toBeInTheDocument();
    expect(screen.getByText("Tell us how we can help.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveAttribute("aria-invalid", "true");
    expect(openMailto).not.toHaveBeenCalled();
  });

  it("rejects a malformed email address", async () => {
    const user = userEvent.setup();
    renderAt("/contact");
    await user.type(screen.getByLabelText("Your name"), "Ada");
    await user.type(screen.getByLabelText("Email address"), "not-an-email");
    await user.type(screen.getByLabelText("Message"), "Hello");
    await user.click(screen.getByRole("button", { name: "Prepare email" }));
    expect(screen.getByText(/Enter a valid email address/)).toBeInTheDocument();
    expect(openMailto).not.toHaveBeenCalled();
  });

  it("opens a prepared email to the company address, as the privacy policy describes", async () => {
    const user = userEvent.setup();
    renderAt("/contact?enquiry=bnutri");
    expect(screen.getByLabelText("What is your enquiry about?")).toHaveValue("bnutri");
    await user.type(screen.getByLabelText("Your name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email address"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Interested in BNutri.");
    await user.click(screen.getByRole("button", { name: "Prepare email" }));

    expect(openMailto).toHaveBeenCalledTimes(1);
    const url = vi.mocked(openMailto).mock.calls[0][0];
    expect(url.startsWith("mailto:support@boltnex.com?")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("Website enquiry: BNutri");
    expect(params.get("body")).toContain("Ada Lovelace");
    expect(params.get("body")).toContain("Interested in BNutri.");
    expect(screen.getByRole("status")).toHaveTextContent("Your email app should now be open");
  });
});

describe("mobile menu", () => {
  it("traps focus, closes on Escape and returns focus to the button", async () => {
    const user = userEvent.setup();
    renderAt("/");
    const trigger = screen.getByRole("button", { name: "Open menu" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Main menu" });
    expect(dialog).toBeInTheDocument();
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(document.documentElement.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(document.documentElement.style.overflow).not.toBe("hidden");
  });

  it("closes after choosing a destination", async () => {
    const user = userEvent.setup();
    renderAt("/");
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(within(screen.getByRole("navigation", { name: "Mobile" })).getByRole("link", { name: "About" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await expectH1("An independent technology company building its own products.");
  });
});

describe("accessibility (structure)", () => {
  it.each(["/", "/products/bqueue", "/products/bnutri", "/about", "/contact", "/careers", "/privacy-policy"])(
    "%s has no axe violations",
    async (path) => {
      const { container } = renderAt(path);
      const results = await axe.run(container, {
        // jsdom has no layout; contrast is audited in a real browser instead.
        rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
      });
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    },
  );
});
