import { getPublishedProducts } from "../content/products";
import { LinkButton } from "../components/ui/link-button";
import { Container } from "../components/ui/section";
import { CascadeField } from "../components/brand/motif";

export default function NotFound() {
  const products = getPublishedProducts();
  return (
    <section className="relative overflow-hidden bg-mist">
      <Container className="relative py-24 md:py-36">
        <CascadeField className="pointer-events-none absolute right-6 top-12 hidden h-64 w-auto text-brand/30 md:right-10 xl:block" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Error 404</p>
        <h1 className="mt-5 max-w-2xl text-display">This page could not be found.</h1>
        <p className="mt-6 max-w-xl text-lg text-slate">
          The page may have moved or the address may be mistyped. These links should help.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <LinkButton to="/">Back to home</LinkButton>
          {products.map((p) => (
            <LinkButton key={p.slug} to={`/products/${p.slug}`} variant="secondary">
              {p.name}
            </LinkButton>
          ))}
          <LinkButton to="/contact" variant="secondary">
            Contact us
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
