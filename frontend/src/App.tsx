import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { resolveRoute } from "./routeConfig";
import { RouteContent } from "./routes";

export default function App() {
  const route = resolveRoute(window.location.pathname);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <RouteContent route={route} />
      </main>

      <SiteFooter />
    </>
  );
}
