import { use, type ComponentType } from "react";

type Settled<P> = Promise<ComponentType<P>> & {
  status?: "fulfilled";
  value?: ComponentType<P>;
};

export interface LazyRoute<P extends object> {
  /** Start (or reuse) loading the page chunk. Resolves with the component. */
  preload: () => Promise<ComponentType<P>>;
  /** Suspends until the chunk is loaded, then renders the page. */
  Component: ComponentType<P>;
}

/**
 * Route-level code splitting that also works for prerendering and hydration.
 *
 * Unlike React.lazy, the promise is marked as fulfilled as soon as the module
 * arrives, so `use()` returns synchronously once the chunk has been preloaded.
 * The client preloads the current route before hydrating, which means the
 * prerendered HTML is adopted without a Suspense fallback or a mismatch.
 */
export function createRoute<P extends object = object>(
  load: () => Promise<{ default: ComponentType<P> }>,
): LazyRoute<P> {
  let cached: Settled<P> | null = null;

  const preload = () => {
    if (!cached) {
      const promise: Settled<P> = load().then((module) => {
        promise.status = "fulfilled";
        promise.value = module.default;
        return module.default;
      }) as Settled<P>;
      cached = promise;
    }
    return cached;
  };

  const Component: ComponentType<P> = (props) => {
    const Page = use(preload());
    return <Page {...props} />;
  };

  return { preload, Component };
}
