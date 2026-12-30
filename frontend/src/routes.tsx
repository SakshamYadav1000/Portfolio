import { Contact } from "./sections/Contact/Contact";
import { Hero } from "./sections/Hero/Hero";
import { Projects } from "./sections/Projects/Projects";
import { Skills } from "./sections/Skills/Skills";
import { SentinelCaseStudy } from "./pages/SentinelCaseStudy/SentinelCaseStudy";
import type { AppRoute } from "./routeConfig";

export function RouteContent({ route }: { route: AppRoute }) {
  switch (route) {
    case "home":
      return (
        <>
          <Hero />
          <Projects />
          <Skills />
          <Contact />
        </>
      );

    case "sentinel":
      return <SentinelCaseStudy />;

    case "not-found":
      return (
        <section className="container" style={{ paddingBlock: "6rem" }}>
          <p className="eyebrow">404 / Transmission lost</p>
          <h1>Page not found.</h1>
          <a href="/">Return to home</a>
        </section>
      );
  }
}
