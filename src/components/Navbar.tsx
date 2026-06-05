import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/universities", label: "Universities" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background shadow-soft border-b">

      <nav className="container flex items-center justify-between h-16 md:h-20">
        
        <Link to="/" className="flex items-center gap-2.5 font-bold text-xl">
          <img 
            src={logo} 
            alt="EduPro Advisor" 
            className="h-16 w-auto object-contain" 
          />

          {/* ✅ Mobile me hide, desktop me show */}
          <span className="hidden md:inline-block text-gradient-brand">
            EduPro Advisor
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-smooth hover:text-primary ${
                  isActive ? "text-primary" : "text-foreground/80"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Button asChild variant="hero" size="sm">
            <Link to="/universities">Find Universities</Link>
          </Button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t shadow-soft animate-fade-in">
          <div className="container py-4 flex flex-col gap-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className="py-2 text-sm font-medium"
              >
                {l.label}
              </NavLink>
            ))}
            <Button asChild variant="hero" size="sm">
              <Link to="/universities">Find Universities</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;