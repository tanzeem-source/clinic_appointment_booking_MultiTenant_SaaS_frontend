import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { getNavLinks } from "./navLinks";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-control px-3 py-2 text-base font-medium transition-colors",
    isActive ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-brand-50",
  );

export function Header() {
  const { user, loading, logout } = useAuth();
  const location = useLocation();
  // The drawer is open only for the page it was opened on, so it closes by itself on navigation.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === location.pathname;
  const setMenuOpen = (open: boolean) =>
    setOpenPath(open ? location.pathname : null);
  const navigate = useNavigate();
  const links = getNavLinks(user?.role);

  // Lock page scroll while the drawer is open, close it with Esc
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const authActions = loading ? null : user ? (
    <div className="flex items-center gap-2">
      <span className="hidden max-w-40 truncate text-sm text-muted lg:inline">
        {user.name}
      </span>
      <Button variant="secondary" size="sm" onClick={handleLogout}>
        <LogOut size={16} aria-hidden="true" /> Log out
      </Button>
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <Link
        to="/login"
        className="tap inline-flex items-center rounded-control px-3 font-semibold text-brand-700 hover:bg-brand-50"
      >
        Log in
      </Link>
      <Link
        to="/register"
        className="tap inline-flex items-center rounded-control bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700"
      >
        Sign up
      </Link>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />

        {/* Tablet and desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/clinic"}
              className={linkClass}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">{authActions}</div>

        {/* Phone: hamburger */}
        <button
          type="button"
          className="tap -mr-2 inline-flex w-11 items-center justify-center rounded-control text-ink hover:bg-brand-50 md:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Phone drawer. Rendered in a portal: the header's backdrop blur would otherwise
          trap a fixed-position child inside the 64px header. */}
      {menuOpen &&
        createPortal(
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-ink/50"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="safe-bottom absolute right-0 top-0 flex h-full w-[min(20rem,85vw)] flex-col gap-4 bg-white p-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-muted">Menu</span>
                <button
                  type="button"
                  className="tap inline-flex w-11 items-center justify-center rounded-control hover:bg-brand-50"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  autoFocus
                >
                  <X size={24} />
                </button>
              </div>
              <nav aria-label="Main" className="flex flex-col gap-1">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/clinic"}
                    className={(s) =>
                      cn(linkClass(s), "tap flex items-center text-lg")
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto border-t border-line pt-4">
                {authActions}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
