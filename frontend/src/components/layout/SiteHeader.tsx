import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type {
  Dispatch,
  MouseEvent,
  MutableRefObject,
  SetStateAction,
} from "react";
import { pageSections, type PageSectionId } from "../../sections/sectionConfig";
import "./SiteHeader.css";

const navigationSectionIds = new Set(["home", "projects", "skills", "contact"]);

const navigationSections = pageSections.filter((section) =>
  navigationSectionIds.has(section.id),
);

function getKnownSection(hash: string): PageSectionId | undefined {
  const id = hash.replace(/^#/, "");
  return pageSections.find((section) => section.id === id)?.id;
}

function sectionIsAligned(section: PageSectionId) {
  const target = document.getElementById(section);
  if (!target) return false;

  const top = target.getBoundingClientRect().top;
  const headerHeight =
    Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue(
        "--header-height",
      ),
    ) || 74;

  const isAtDocumentEnd =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;

  return (
    (section === "home" && Math.abs(top) < 40) ||
    Math.abs(top - headerHeight - 16) < 48 ||
    (isAtDocumentEnd &&
      target.getBoundingClientRect().bottom <= window.innerHeight)
  );
}

function finishPendingNavigation(
  pendingRef: MutableRefObject<PageSectionId | null>,
  timerRef: MutableRefObject<number | null>,
  setActiveId: Dispatch<SetStateAction<PageSectionId>>,
) {
  const section = pendingRef.current;
  if (!section) return;

  pendingRef.current = null;

  if (timerRef.current !== null) {
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }

  if (sectionIsAligned(section)) setActiveId(section);
}

function schedulePendingNavigationFinish(
  pendingRef: MutableRefObject<PageSectionId | null>,
  timerRef: MutableRefObject<number | null>,
  setActiveId: Dispatch<SetStateAction<PageSectionId>>,
) {
  if (!pendingRef.current) return;

  if (timerRef.current !== null) {
    window.clearTimeout(timerRef.current);
  }

  timerRef.current = window.setTimeout(
    () => finishPendingNavigation(pendingRef, timerRef, setActiveId),
    250,
  );
}

export function SiteHeader() {
  const isHomePage = window.location.pathname === "/";

  const [activeId, setActiveId] = useState<PageSectionId>(() => {
    if (window.location.pathname.startsWith("/projects/")) {
      return "projects";
    }

    return getKnownSection(window.location.hash) ?? "home";
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pendingNavigationRef = useRef<PageSectionId | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isHomePage) return;

    let initialScrollFrame: number | null = null;

    const initialId = getKnownSection(window.location.hash);

    if (initialId) {
      initialScrollFrame = requestAnimationFrame(() => {
        document.getElementById(initialId)?.scrollIntoView({
          behavior: "auto",
          block: "start",
        });
      });
    }

    const intersectingSections = new Set<PageSectionId>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const section = getKnownSection(`#${entry.target.id}`);
          if (!section) continue;

          if (entry.isIntersecting) intersectingSections.add(section);
          else intersectingSections.delete(section);
        }

        const activeLine = window.innerHeight * 0.255;

        const section = [...intersectingSections].sort((a, b) => {
          const topA =
            document.getElementById(a)?.getBoundingClientRect().top ?? 0;
          const topB =
            document.getElementById(b)?.getBoundingClientRect().top ?? 0;

          return Math.abs(topA - activeLine) - Math.abs(topB - activeLine);
        })[0];

        if (section) setActiveId(section);
      },
      { rootMargin: "-18% 0px -67% 0px", threshold: 0 },
    );

    for (const section of pageSections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }

    const syncFromHistory = () => {
      const section = getKnownSection(window.location.hash);
      if (!section) return;

      pendingNavigationRef.current = section;
      setActiveId(section);

      document.getElementById(section)?.scrollIntoView({
        behavior: "auto",
        block: "start",
      });

      schedulePendingNavigationFinish(
        pendingNavigationRef,
        settleTimerRef,
        setActiveId,
      );
    };

    const handleScroll = () => {
      const atDocumentEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (atDocumentEnd && !pendingNavigationRef.current) {
        setActiveId("contact");
      }

      schedulePendingNavigationFinish(
        pendingNavigationRef,
        settleTimerRef,
        setActiveId,
      );
    };

    window.addEventListener("hashchange", syncFromHistory);
    window.addEventListener("popstate", syncFromHistory);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHistory);
      window.removeEventListener("popstate", syncFromHistory);
      window.removeEventListener("scroll", handleScroll);

      if (initialScrollFrame !== null) {
        cancelAnimationFrame(initialScrollFrame);
      }

      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!isHomePage || pendingNavigationRef.current) return;

    const nextHash = `#${activeId}`;

    if (window.location.hash !== nextHash) {
      window.history.replaceState(window.history.state, "", nextHash);
    }
  }, [activeId, isHomePage]);

  function navigateTo(sectionId: PageSectionId) {
    if (!isHomePage) {
      window.location.assign(`/#${sectionId}`);
      return;
    }

    const nextHash = `#${sectionId}`;
    pendingNavigationRef.current = sectionId;

    if (window.location.hash !== nextHash) {
      window.history.pushState(window.history.state, "", nextHash);
    }

    setActiveId(sectionId);

    const target = document.getElementById(sectionId);
    target?.focus({ preventScroll: true });

    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });

    schedulePendingNavigationFinish(
      pendingNavigationRef,
      settleTimerRef,
      setActiveId,
    );
  }

  function handleNavigationClick(
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: PageSectionId,
  ) {
    setIsMenuOpen(false);

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigateTo(sectionId);
  }

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="site-header-inner container">
        <nav
          className={`site-nav${isMenuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationSections.map((section) => (
            <a
              key={section.id}
              className={
                activeId === section.id ? "nav-link is-active" : "nav-link"
              }
              href={isHomePage ? `#${section.id}` : `/#${section.id}`}
              aria-current={
                isHomePage && activeId === section.id ? "location" : undefined
              }
              onClick={(event) => handleNavigationClick(event, section.id)}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="site-header-tools">
          <button
            className="mobile-nav-toggle"
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            ref={menuButtonRef}
          >
            {isMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
