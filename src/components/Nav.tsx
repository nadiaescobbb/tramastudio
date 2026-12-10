import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Menu, X } from "lucide-react";
import { waLink } from "@/data/projects";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Proyectos", to: "/proyectos", isHash: false },
  { label: "Cómo trabajamos", to: "/#proceso", isHash: true },
  { label: "Servicios", to: "/#servicios", isHash: true },
  { label: "Preguntas", to: "/#preguntas", isHash: true },
] as const;

const WHATSAPP_MESSAGE = "Hola, vi HeyTrama y quiero contarte sobre mi proyecto.";
const navPillBase = "rounded-full backdrop-blur-md border transition-colors";

interface NavProps {
  variant?: "default" | "dark-transparent";
}

export const Nav = ({ variant = "default" }: NavProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";
  const isDark = variant === "dark-transparent" || pathname.startsWith("/proyectos");
  const navPillDark = "bg-black/40 border-white/10 text-white";
  const navPillLight = "bg-white/90 border-black/5 text-black/80";
  const navPillClasses = `${navPillBase} ${isDark ? navPillDark : navPillLight}`;
  const navLinkDark = isDark ? "nav-menu-link-dark" : "";

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const previousOverflowRef = useRef<string | null>(null);

  const restoreBodyOverflow = useCallback(() => {
    if (previousOverflowRef.current === null) return;

    document.body.style.overflow = previousOverflowRef.current;
    previousOverflowRef.current = null;
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    restoreBodyOverflow();
    if (restoreFocus) toggleBtnRef.current?.focus();
  }, [restoreBodyOverflow]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return restoreBodyOverflow;
  }, [isOpen, restoreBodyOverflow]);

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 50);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
        'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const firstElement = focusables[0];
      const lastElement = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu, isOpen]);

  const handleHashClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
      event.preventDefault();
      closeMenu();

      const hash = to.slice(to.indexOf("#"));
      if (pathname !== "/") {
        navigate(`/${hash}`);
      } else {
        navigate(hash, { replace: true });
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
        });
      });
    },
    [closeMenu, navigate, pathname]
  );

  const handleVolver = useCallback(() => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }, [navigate]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[100] flex justify-between items-center p-6 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            to="/"
            className={`nav-brand-pill static pointer-events-auto flex items-center ${
              isDark ? "nav-pill-dark" : ""
            }`}
            onClick={() => closeMenu()}
          >
            <Logo size={36} />
            <span className="nav-brand-label">
              <svg
                viewBox="0 0 128 40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 2 6 C 7 6 9 13 6 20 C 3 27 8 34 2 34 L 18 35 C 44 37 86 38 112 34 C 122 32 126 26 126 19 C 126 11 120 4 109 4 C 78 4 38 5 2 6 Z" />
              </svg>
              <span>HeyTrama</span>
            </span>
          </Link>
          {!isHome && (
            <button
              type="button"
              onClick={handleVolver}
              aria-label="Volver atrás"
              className={`nav-volver-pill pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[15px] md:text-sm shadow-sm backdrop-blur-md ${
                isDark
                  ? "border-white/20 bg-transparent text-white"
                  : "border-black/10 bg-white/80 text-[#171717]"
              }`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Volver</span>
            </button>
          )}
        </div>

        <nav
          className={`nav-menu-pill nav-puzzle-surface relative flex items-center pointer-events-auto ${navPillClasses} ${
            isDark ? "nav-pill-dark" : ""
          } ${isOpen ? "open" : ""}`}
          aria-label="Navegación principal"
        >
          <svg
            className="nav-puzzle-outline hidden lg:block"
            viewBox="0 0 760 52"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 26 2 L 545 2 Q 553 2 548.4 6 A 28 28 0 0 0 548.4 46 Q 553 50 545 50 L 26 50 A 24 24 0 0 1 26 2 Z" />
            <path d="M 568 2 L 734 2 A 24 24 0 0 1 734 50 L 568 50 A 24 24 0 0 1 568 2 Z" />
          </svg>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.map(({ label, to, isHash }) =>
              isHash ? (
                <a
                  key={label}
                  href={to}
                  className={`nav-menu-link ${navLinkDark}`}
                  onClick={(event) => handleHashClick(event, to)}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={label}
                  to={to}
                  className={`nav-menu-link ${navLinkDark}`}
                  onClick={() => closeMenu()}
                >
                  {label}
                </Link>
              )
            )}
          </div>

          <a
            href={waLink(WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={`nav-menu-cta group ${!isScrolled && isHome ? "unscrolled" : ""}`}
          >
            <span>Contar mi proyecto</span>
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className={`nav-mobile-toggle md:hidden ${isDark ? "bg-black/40 text-white" : ""}`}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menú</span>
          </button>

        </nav>

        {isOpen && (
          <div
            id="mobile-navigation"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className={`mobile-nav-panel open pointer-events-auto fixed left-6 right-6 top-24 w-auto max-w-none rounded-[1.75rem] border p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-2xl md:hidden ${
              isDark
                ? "border-white/10 bg-neutral-950/95 text-white"
                : "border-black/10 bg-white/95"
            }`}
          >
            {NAV_LINKS.map(({ label, to, isHash }, index) =>
              isHash ? (
                <a
                  key={label}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={to}
                  onClick={(event) => handleHashClick(event, to)}
                  className="mobile-overlay-link"
                  style={{ transitionDelay: `${100 + index * 100}ms` }}
                >
                  {label}
                </a>
              ) : (
                <Link
                  key={label}
                  ref={index === 0 ? firstLinkRef : undefined}
                  to={to}
                  onClick={() => closeMenu()}
                  className="mobile-overlay-link"
                  style={{ transitionDelay: `${100 + index * 100}ms` }}
                >
                  {label}
                </Link>
              )
            )}
            <div className="mt-8 border-t border-border pt-8">
              <a
                href={waLink(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-trama group w-full justify-center"
              >
                <span>Contar mi proyecto</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 z-[90] bg-background/30 backdrop-blur-sm animate-in fade-in duration-700 md:hidden"
          onClick={() => closeMenu(true)}
        />
      )}
    </>
  );
};
