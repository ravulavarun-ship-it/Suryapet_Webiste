import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Facebook, Twitter, Youtube, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Curriculum", path: "/curriculum" },
  { label: "Infrastructure", path: "/infrastructure" },
  {
    label: "Facilities",
    children: [
      { label: "Laboratories", path: "/facilities/laboratories" },
      { label: "Boarding & Hostel", path: "/facilities/hostel" },
      { label: "Transport", path: "/facilities/transport" },
      { label: "Games", path: "/facilities/games" },
      { label: "Library", path: "/facilities/library" },
    ],
  },
  { label: "Pre-Primary", path: "/pre-primary" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
  { label: "Mandatory Public Disclosure", path: "/mandatory-disclosure", highlight: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [facilityOpen, setFacilityOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setFacilityOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;
  const isHome = location.pathname === "/";
  const isGlass = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : isHome
            ? "bg-white/10 backdrop-blur-md border-b border-white/10"
            : "bg-primary"
        }`}
    >
      {/* Top bar */}
      <div className={`hidden md:flex items-center justify-end gap-4 px-6 py-1.5 text-xs ${scrolled ? "bg-primary text-primary-foreground" : isHome ? "bg-white/10 text-white" : "bg-primary/90 text-primary-foreground"
        }`}>
        <span className="mr-auto font-medium tracking-wide">Follow Us :</span>
        <a href="https://www.facebook.com/Description-of-SR-Institutions-102537235609312/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Facebook className="w-3.5 h-3.5" /></a>
        <a href="https://twitter.com/sreduacdemy" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Twitter className="w-3.5 h-3.5" /></a>
        <a href="https://youtu.be/a_5-frvChIc" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Youtube className="w-3.5 h-3.5" /></a>
        <a href="https://www.instagram.com/sreducationalacademy/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Instagram className="w-3.5 h-3.5" /></a>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          {/* <div className={`font-heading font-bold text-xl tracking-tight ${scrolled ? "text-primary" : "text-white drop-shadow"}`}>
            SR <span className={scrolled ? "text-secondary" : "text-secondary"}>PRIME</span>
          </div> */}
          <img
            src="/logo.png"
            alt="SR Prime School"
            className="h-12 w-auto object-contain"
          />
          <span className={`hidden sm:block text-[10px] leading-tight font-medium ${scrolled ? "text-muted-foreground" : "text-white/80"}`}>
            Day & Residential<br />School
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="relative group">
                <button className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${scrolled ? "text-foreground hover:text-primary hover:bg-muted" : "text-white drop-shadow hover:text-white hover:bg-white/15"}`}>
                  {link.label}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white rounded-lg shadow-xl border py-2 min-w-[200px]">
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${link.highlight
                    ? scrolled
                      ? "text-foreground font-semibold hover:text-primary"
                      : "text-white font-semibold drop-shadow hover:text-white/80"
                    : isActive(link.path)
                      ? scrolled
                        ? "bg-primary text-primary-foreground"
                        : "bg-white/20 text-white"
                      : scrolled
                        ? "text-foreground hover:text-primary hover:bg-muted"
                        : "text-white drop-shadow hover:text-white hover:bg-white/15"
                  }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-md ${scrolled ? "text-foreground" : "text-white drop-shadow"}`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden"
          >
            <div className="p-4 space-y-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      onClick={() => setFacilityOpen(!facilityOpen)}
                      className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium text-foreground rounded-md hover:bg-muted"
                    >
                      {link.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${facilityOpen ? "rotate-180" : ""}`} />
                    </button>
                    {facilityOpen && (
                      <div className="ml-4 space-y-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-3 py-2.5 text-sm font-medium rounded-md ${isActive(link.path) ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                      }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}