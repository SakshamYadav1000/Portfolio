export type AppRoute = "home" | "sentinel" | "not-found";

export function resolveRoute(pathname: string): AppRoute {
  const path = pathname.replace(/\/+$/, "") || "/";

  switch (path) {
    case "/":
      return "home";
    case "/projects/sentinel":
      return "sentinel";
    default:
      return "not-found";
  }
}
