"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

type DropdownLink = { label: string; sub: string; href: string };
type NavItem =
  | { label: string; href: string; dropdown?: undefined }
  | { label: string; href?: undefined; dropdown: { heading: string; items: DropdownLink[] } };

const NAV_ITEMS: NavItem[] = [
  {
    label: "Company",
    dropdown: {
      heading: "About",
      items: [
        { label: "About Us", sub: "Discover our story", href: "/about" },
        { label: "Insurance", sub: "Protect your investments", href: "/insurance" },
        { label: "Regulations", sub: "Compliance and security", href: "/regulations" },
        { label: "Lead Traders", sub: "Meet our top-performing traders", href: "/lead-traders" },
        { label: "Security", sub: "Your assets are protected", href: "/security" },
      ],
    },
  },
  {
    label: "Mirror trading",
    dropdown: {
      heading: "Trades",
      items: [
        { label: "Options copy trading", sub: "Copy top traders' options strategies", href: "/option-copy-trading" },
        { label: "Advanced trading account above PDT", sub: "Trade with higher limits and features", href: "/advance-trading" },
        { label: "Live trading interface", sub: "Real-time trading experience", href: "/trading-live" },
      ],
    },
  },
  {
    label: "Stocks",
    dropdown: {
      heading: "Stocks",
      items: [
        { label: "Swing trading", sub: "Short-term stock trading strategies", href: "/swing-trading" },
        { label: "Futures", sub: "Trade futures contracts", href: "/futures" },
        { label: "Options", sub: "Leverage options for flexibility", href: "/option-trading" },
        { label: "Oil and gas", sub: "Invest in energy sector assets", href: "/oil-and-gas" },
      ],
    },
  },
  { label: "Software", href: "/software" },
  { label: "Insight", href: "/insight" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    // Fixed (not sticky): every site page reserves pt-16 / lg:pt-20 for it.
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0b2a6f] shadow-lg shadow-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <Image
            src="/logos/bridgeways-trades-logo-horizontal-dark.svg"
            alt="BridgewayTrades"
            width={401}
            height={118}
            priority
            className="h-11 lg:h-13 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setHoveredNav(item.label)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <button
                  className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-blue-300 transition-colors py-2"
                  aria-expanded={hoveredNav === item.label}
                  onClick={() => setHoveredNav(hoveredNav === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
                {hoveredNav === item.label && (
                  <div className="absolute top-full left-0 mt-1 bg-white shadow-xl rounded-b-lg p-5 w-[520px] max-w-[calc(100vw-2rem)] z-50 border-t-2 border-blue-500">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-3">
                      {item.dropdown.heading}
                    </h4>
                    <ul className="grid grid-cols-3 gap-3 list-none p-0 m-0">
                      {item.dropdown.items.map((di) => (
                        <li key={di.href}>
                          <Link
                            href={di.href}
                            onClick={() => setHoveredNav(null)}
                            className="block h-full p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors no-underline"
                          >
                            <span className="text-sm font-medium text-gray-800 block">{di.label}</span>
                            <span className="block text-xs text-gray-500 mt-0.5">{di.sub}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white/80 hover:text-blue-300 transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden lg:inline-flex text-sm font-medium text-white/80 hover:text-blue-300 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center px-3 py-1.5 sm:px-5 sm:py-2 bg-white text-blue-700 text-xs sm:text-sm font-semibold rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            Get Started
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 text-white/80"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#08225c] border-t border-white/10 px-4 pb-6 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between py-3 text-sm font-medium text-white/80"
                  onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                  aria-expanded={mobileExpanded === item.label}
                >
                  {item.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileExpanded === item.label && (
                  <div className="pl-3 space-y-1 mb-2">
                    {item.dropdown.items.map((di) => (
                      <Link
                        key={di.href}
                        href={di.href}
                        className="block py-2 px-3 rounded-lg bg-white/10 text-sm text-white/80 no-underline"
                        onClick={() => setMobileOpen(false)}
                      >
                        {di.label}
                        <span className="block text-xs text-white/50">{di.sub}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="block py-3 text-sm font-medium text-white/80 no-underline"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            href="/register"
            className="block mt-3 text-center py-2.5 bg-white text-blue-700 text-sm font-semibold rounded-lg no-underline"
            onClick={() => setMobileOpen(false)}
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="block mt-2 text-center py-2.5 border border-white/30 text-white text-sm font-semibold rounded-lg no-underline"
            onClick={() => setMobileOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}
