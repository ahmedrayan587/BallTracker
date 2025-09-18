import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLeague } from "../context/LeagueContext";

export default function Header() {
  const { activeLink, setActiveLink } = useLeague();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // ✅ Define your nav links with proper paths
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "League", path: "/league" },
    { name: "Player", path: "/player" },
    /*{ name: "Compare", path: "/compare" },
    { name: "Seasons", path: "/seasons" },
    { name: "Predictions", path: "/predictions" },
    { name: "Stats Explorer", path: "/stats-explorer" },*/
    { name: "About", path: "/about" },
  ];

  // ✅ Update activeLink automatically when route changes
  useEffect(() => {
    const current = navLinks.find((link) => link.path === location.pathname);
    if (current) {
      setActiveLink(current.name);
    }
  }, [location.pathname, setActiveLink]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--main-color)] shadow-lg"
          : "bg-[var(--main-color)]/90"
      }`}
    >
      <div className="flex items-center justify-between whitespace-nowrap px-4 py-3 md:px-8 lg:px-10 lg:py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 md:gap-4">
          <svg
            className="h-4 w-4 md:h-6 md:w-6 text-[var(--text-color)]"
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z"
              fill="currentColor"
              fillRule="evenodd"
            ></path>
            <path
              clipRule="evenodd"
              d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z"
              fill="currentColor"
              fillRule="evenodd"
            ></path>
          </svg>
          <h1 className="text-[var(--text-color)] text-lg md:text-xl font-bold tracking-tight">
            BallTracker
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-1 justify-center">
          <ul className="flex items-center gap-x-4 xl:gap-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={`text-xs xl:text-sm font-medium transition-colors duration-200 ${
                    activeLink === link.name
                      ? "text-[var(--text-color)] font-semibold"
                      : "text-gray-300 hover:text-[var(--text-color)]"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full bg-[var(--secondary-color)] text-[var(--text-color)]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-[var(--main-color)] border-t border-[var(--secondary-color)] overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 py-3">
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={`block py-2 px-3 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activeLink === link.name
                      ? "text-[var(--text-color)] bg-[var(--secondary-color)] font-semibold"
                      : "text-gray-300 hover:text-[var(--text-color)] hover:bg-[var(--secondary-color)]"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
