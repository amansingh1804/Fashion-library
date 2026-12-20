import { useEffect, useState } from "react";

export type AppRoute = {
  path: string;
  citySlug?: string;
  hash?: string;
};

const VALID_PREFIXES = [
  "/",
  "/founder-films",
  "/cities",
  "/brands",
  "/craft",
  "/people",
  "/shopping-guides",
  "/journal",
  "/about",
  "/media",
  "/social",
  "/contact",
];

function parseHashRoute(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, "");
  if (!cleaned || cleaned === "/") {
    return { path: "/" };
  }

  // Page route: #/founder-films or #/cities/bangkok or #/cities/bangkok#craft
  if (cleaned.startsWith("/")) {
    const [routePart, subHash] = cleaned.split("#");
    const normalizedPath = routePart.replace(/\/+$/, "") || "/";

    if (normalizedPath.startsWith("/cities/")) {
      const slug = normalizedPath.slice("/cities/".length).toLowerCase();
      return {
        path: `/cities/${slug}`,
        citySlug: slug,
        hash: subHash,
      };
    }

    if (normalizedPath === "/cities") {
      return { path: "/cities/seoul", citySlug: "seoul", hash: subHash };
    }

    if (VALID_PREFIXES.includes(normalizedPath)) {
      return { path: normalizedPath, hash: subHash };
    }

    return { path: "/", hash: subHash };
  }

  // Homepage anchor hash like #films, #catalogue, #about, #footer
  return { path: "/", hash: cleaned };
}

export function getCurrentRoute(): AppRoute {
  if (typeof window === "undefined") return { path: "/" };
  return parseHashRoute(window.location.hash);
}

export function navigateTo(target: string): void {
  if (typeof window === "undefined") return;

  // External links
  if (/^https?:\/\//i.test(target) || target.startsWith("mailto:")) {
    window.open(target, "_blank", "noopener,noreferrer");
    return;
  }

  // Bare homepage anchor (#films, #about, #footer, #editorial-media, #cities)
  if (target.startsWith("#") && !target.startsWith("#/")) {
    const anchor = target.slice(1);
    const current = getCurrentRoute();
    if (current.path !== "/") {
      window.location.hash = `#${anchor}`;
      setTimeout(() => {
        if (anchor === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
      return;
    }

    if (anchor === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
    }
    return;
  }

  const normalized = target.startsWith("#") ? target : `#${target.startsWith("/") ? target : `/${target}`}`;
  const parsed = parseHashRoute(normalized);

  if (window.location.hash !== normalized) {
    window.location.hash = normalized;
  } else {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  if (parsed.hash) {
    setTimeout(() => {
      document.getElementById(parsed.hash!)?.scrollIntoView({ behavior: "smooth" });
    }, 90);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function useRoute(): AppRoute {
  const [route, setRoute] = useState<AppRoute>(() => getCurrentRoute());

  useEffect(() => {
    const sync = () => {
      const next = getCurrentRoute();
      setRoute(next);
      if (next.hash) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (next.hash === "top") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              document.getElementById(next.hash!)?.scrollIntoView({ behavior: "smooth" });
            }
          }, 60);
        });
      }
    };

    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  return route;
}
