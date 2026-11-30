import Link from "next/link";
import Image from "next/image";
import GetAppSection from "./GetAppSection";

type FooterLink = { label: string; href: string };

const FOOTER_COLS: { head: string; links: FooterLink[] }[] = [
  {
    head: "Trades",
    links: [
      { label: "Swing Trading", href: "/swing-trading" },
      { label: "Futures", href: "/futures" },
      { label: "Buy Options", href: "/option-trading" },
      { label: "Oil & Gas", href: "/oil-and-gas" },
    ],
  },
  {
    head: "Tools",
    links: [
      { label: "Option Copy Trading", href: "/option-copy-trading" },
      { label: "Stock and Advance Trading", href: "/advance-trading" },
      { label: "Buy Live Trading", href: "/trading-live" },
      { label: "Copy Trading", href: "/lead-traders" },
      { label: "AutoGuard™", href: "/autoguard" },
    ],
  },
  {
    head: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Insurance", href: "/insurance" },
      { label: "Demo Account", href: "/register" },
      { label: "Leader", href: "/leader" },
      { label: "Affiliate", href: "/affiliate" },
      { label: "Broker", href: "/broker" },
    ],
  },
  {
    head: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "System Status", href: "/system-status" },
      { label: "Latest market news", href: "/trade-news" },
      { label: "Refer a Friend", href: "/refer-a-friend" },
      { label: "FAQ", href: "/faq" },
      { label: "User Guide", href: "/user-guide" },
      { label: "Leader Guide", href: "/leader-guide" },
      { label: "Affiliate Guide", href: "/affiliate-guide" },
    ],
  },
  {
    head: "Legals",
    links: [
      { label: "Terms & Conditions", href: "/terms-of-service" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "AML Policy", href: "/aml-policy" },
      { label: "Regulations", href: "/regulations" },
      { label: "Cookies Policy", href: "/cookies-policy" },
      { label: "Risk Disclaimer", href: "/risk-disclaimer" },
      { label: "Conflict of Interest Policy", href: "/conflict-of-interest" },
      { label: "Declaration of Consent", href: "/declaration-of-consent" },
      { label: "End-User License Agreement", href: "/end-user-license-agreement" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0a1733] text-xs text-[#93aedd]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          {/* Brand */}
          <div className="shrink-0 lg:w-60">
            <Link href="/" className="inline-block">
              <Image
                src="/logos/bridgeways-trades-logo-horizontal-dark.svg"
                alt="BridgewayTrades"
                width={401}
                height={118}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm">Copy trade with BridgewayTrades</p>
            <a
              href="mailto:support@bridgewaystrade.com"
              className="mt-3 inline-block wrap-anywhere text-sm text-white/80 no-underline transition-colors hover:text-white"
            >
              support@bridgewaystrade.com
            </a>
            <div className="mt-5">
              <GetAppSection />
            </div>
          </div>

          {/* Link grid */}
          <nav
            aria-label="Footer"
            className="grid max-w-4xl flex-1 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
          >
            {FOOTER_COLS.map((col) => (
              <div key={col.head} className="min-w-0">
                <h3 className="mb-3 text-base font-semibold text-white">{col.head}</h3>
                <ul className="m-0 list-none space-y-3 p-0">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-xs text-[#93aedd] no-underline transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Disclaimer — bordered box */}
        <div className="mt-10 rounded-xl border border-[#22345e] p-5">
          <div className="space-y-4 leading-relaxed">
            <p>
              Disclaimer: BRIDGEWAYTRADES ( CRD # 147179/SEC#:801-69167 ), a
              Financial Services Company authorised and regulated by the
              Securities and Exchange Commission (SEC) and registered with the
              Financial Industry Regulatory Authority (FINRA) under the above
              referenced registration numbers. BRIDGEWAYTRADES is a duly
              incorporated limited liability company operating as a licensed
              investment and social trading platform, providing access to global
              financial markets including equities, commodities, currencies,
              indices, and digital assets. BRIDGEWAYTRADES operates across
              multiple jurisdictions in accordance with applicable securities
              laws and financial services regulations, offering its products and
              services to eligible clients in jurisdictions where such services
              are permitted by law. The company maintains its principal place of
              business in the United States and operates internationally through
              its affiliates and correspondent entities, all of which are
              subject to the oversight and regulatory framework established by
              the relevant authorities in their respective regions.
              BRIDGEWAYTRADES is committed to full regulatory compliance and the
              protection of its clients&apos; interests at all times. Clients who
              are tax residents of certain jurisdictions may be subject to local
              income taxes on income (profits) and assets in accordance with
              applicable tax laws in their country of residence.
            </p>
            <p>
              Past performance is not an indication of future results. You
              should seek advice from an independent and suitably licensed
              financial advisor and ensure that you have the risk appetite,
              relevant experience and knowledge before you decide to trade.
              Under no circumstances shall BRIDGEWAYTRADES have any liability to any
              person or entity for any loss or damage in whole or part caused
              by, resulting from, or relating to any transactions related to
              Stock and options investments are risky and do not benefit from
              the protections available to clients receiving MiFID regulated
              investment services for dispute resolution. Trading with
              BRIDGEWAYTRADES by following and/or copying or replicating the trades
              of other traders involves a high level of risks, even when
              following and/or copying or replicating the top-performing
              traders. Such risks include the risk that you may be
              following/copying the trading decisions of possibly inexperienced
              or unprofessional traders, or traders whose ultimate purpose or
              intention, or financial status may differ from yours. Past
              performance of a BRIDGEWAYTRADES Community Member is not a reliable
              indicator of his future performance. Content on BRIDGEWAYTRADES&apos;s
              social trading platform is generated by members of its community
              and does not contain advice or recommendations by or on behalf of
              BRIDGEWAYTRADES - Your Social Investment Network.
            </p>
            <p className="border-t border-[#22345e] pt-4">
              Copyright &copy; 2006-2026 BRIDGEWAYTRADES - Your Social Investment Network,
              All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
