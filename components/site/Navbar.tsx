"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

type SimpleLink = { label: string; href: string };

type NavItem =
  | { label: string; href: string; dropdown?: undefined }
  | {
      label: string;
      href?: undefined;
      dropdown: { groups: { heading?: string; links: SimpleLink[] }[] };
    };

// Mirrors the footer's own link groups (components/site/Footer.tsx) so the
// navbar and footer never drift out of sync with each other.
const NAV_ITEMS: NavItem[] = [
  {
    label: "Company",
    dropdown: {
      groups: [
        {
          heading: "About",
          links: [
            { label: "About us", href: "/about" },
            { label: "AutoGuard™", href: "/autoguard" },
          ],
        },
        {
          heading: "Partnerships",
          links: [
            { label: "Leader", href: "/leader" },
            { label: "Affiliate", href: "/affiliate" },
            { label: "Broker", href: "/broker" },
          ],
        },
      ],
    },
  },
  {
    label: "Resources",
    dropdown: {
      groups: [
        {
          links: [
            { label: "Affiliate Guide", href: "/affiliate-guide" },
            { label: "Leader Guide", href: "/leader-guide" },
            { label: "User Guide", href: "/user-guide" },
            { label: "FAQ", href: "/faq" },
          ],
        },
      ],
    },
  },
  {
    label: "Legal",
    dropdown: {
      groups: [
        {
          links: [
            { label: "Terms Of Service", href: "/terms-of-service" },
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Cookies Policy", href: "/cookies-policy" },
            { label: "Risk Disclaimer", href: "/risk-disclaimer" },
          ],
        },
        {
          links: [
            { label: "Conflict of Interest Policy", href: "/conflict-of-interest" },
            { label: "Declaration of Consent", href: "/declaration-of-consent" },
            { label: "End-User License Agreement", href: "/end-user-license-agreement" },
          ],
        },
      ],
    },
  },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [mobileExpanded, setMobileExpanded] = React.useState<string | null>(null);
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-[#040b1f]/80 backdrop-blur-xl shadow-lg shadow-black/[0.03] dark:shadow-black/20 border-b border-gray-200/50 dark:border-white/[0.06]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logos/bridgewaystrade-wordmark-light.png"
              alt="BridgewayTrades"
              width={2161}
              height={487}
              priority
              className="h-8 sm:h-9 lg:h-10 w-auto dark:hidden"
            />
            <Image
              src="/logos/bridgewaystrade-wordmark-dark.png"
              alt="BridgewayTrades"
              width={2161}
              height={487}
              priority
              className="hidden h-8 sm:h-9 lg:h-10 w-auto dark:block"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setHovered(item.label)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <button
                    className="flex items-center gap-1 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 transition-colors hover:text-[var(--primary)] dark:hover:text-[var(--primary)]"
                    aria-expanded={hovered === item.label}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>

                  {hovered === item.label && (
                    <div className="absolute left-1/2 top-full z-10 w-max min-w-[220px] -translate-x-1/2 pt-3">
                      <div className="flex gap-8 rounded-2xl border border-gray-200/70 dark:border-white/10 bg-white dark:bg-[#0a1733] p-5 shadow-xl shadow-black/10 dark:shadow-black/30">
                        {item.dropdown.groups.map((group, gi) => (
                          <div key={gi}>
                            {group.heading && (
                              <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                                {group.heading}
                              </p>
                            )}
                            <ul className="flex flex-col gap-2">
                              {group.links.map((l) => (
                                <li key={l.label}>
                                  <Link
                                    href={l.href}
                                    className="whitespace-nowrap text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[var(--primary)] dark:hover:text-[var(--primary)]"
                                  >
                                    {l.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-gray-600 dark:text-gray-300 transition-colors hover:text-[var(--primary)] dark:hover:text-[var(--primary)]"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="rounded-full border border-gray-300 dark:border-white/20 bg-transparent px-5 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 transition-all hover:border-[var(--primary)] hover:text-[var(--primary)] dark:hover:border-[var(--primary)] dark:hover:text-[var(--primary)]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--primary-hover)] hover:shadow-lg hover:shadow-blue-600/25 hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 sm:gap-2 lg:hidden">
            <Link
              href="/register"
              className="rounded-full bg-[var(--primary)] px-4 sm:px-4 py-2 sm:py-2 text-[11px] sm:text-[10px] font-semibold text-white transition-all hover:bg-[var(--primary-hover)] whitespace-nowrap"
            >
              Get Started
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 sm:h-9 sm:w-9 flex-col items-center justify-center gap-1 sm:gap-1.5 shrink-0"
              aria-label="Toggle menu"
            >
              <span
                className={`h-0.5 w-4.5 sm:w-5 bg-gray-600 dark:bg-gray-300 transition-all duration-300 ${
                  mobileMenuOpen ? "translate-y-1.5 sm:translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-4.5 sm:w-5 bg-gray-600 dark:bg-gray-300 transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-4.5 sm:w-5 bg-gray-600 dark:bg-gray-300 transition-all duration-300 ${
                  mobileMenuOpen ? "-translate-y-1.5 sm:-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Animated slide */}
      <div
        className={`absolute left-0 right-0 top-full overflow-hidden transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? "max-h-[85vh] opacity-100 overflow-y-auto" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 dark:bg-[#040b1f]/95 backdrop-blur-xl px-4 py-5 shadow-xl border-b border-gray-200/50 dark:border-white/[0.06]">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="border-b border-gray-200/60 dark:border-white/[0.06] last:border-b-0">
                  <button
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-white/5"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileExpanded === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="flex flex-col gap-4 px-3 pb-3">
                      {item.dropdown.groups.map((group, gi) => (
                        <div key={gi}>
                          {group.heading && (
                            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                              {group.heading}
                            </p>
                          )}
                          <div className="flex flex-col gap-1">
                            {group.links.map((l) => (
                              <Link
                                key={l.label}
                                href={l.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-lg px-2 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-white/5"
                              >
                                {l.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors hover:bg-blue-50 dark:hover:bg-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-2 border-t border-gray-200 dark:border-white/10 pt-3">
              <Link
                href="/login"
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors hover:bg-blue-50 dark:hover:bg-white/5"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
