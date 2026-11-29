import Link from "next/link";
import type { Metadata } from "next";
import { truncateDescription } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Regulations & Compliance",
    alternates: { canonical: "/regulations" },
    description: truncateDescription("We have a range of trading tools to help you manage your trading risk, improve your trading strategies and stay in the know."),
  };
}
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { FadeUp, ZoomIn } from "@/components/newlanding/motion";
import { BadgeCheck, FileText, ShieldAlert, UserCheck } from "lucide-react";

// What BridgewayTrades actually does for compliance (no registration claims).
const practices = [
  {
    Icon: UserCheck,
    head: "Identity verification (KYC)",
    body: "Every client completes identity verification before trading, so we know who we are working with and can keep accounts secure.",
    href: "/kyc",
  },
  {
    Icon: ShieldAlert,
    head: "Anti-money-laundering controls",
    body: "We monitor activity to detect, prevent and report money laundering and terrorist financing.",
    href: "/aml-policy",
    cta: "Read our AML Policy",
  },
  {
    Icon: FileText,
    head: "Clear client policies",
    body: "Our terms, privacy policy and risk disclosures are published in full, so you always know how the platform works.",
    href: "/terms-of-service",
    cta: "View Terms & Conditions",
  },
  {
    Icon: BadgeCheck,
    head: "Transparent risk disclosure",
    body: "Trading involves risk. We explain the risks of copy trading clearly before you invest.",
    href: "/risk-disclaimer",
    cta: "Read the Risk Disclaimer",
  },
];

const darkGradient =
  "linear-gradient(transparent 0%,#000 95%),radial-gradient(194.14% 91.43% at 2.43% 88.15%,rgba(10,10,10,.8) 0%,rgba(10,10,10,0) 100%),conic-gradient(from 5deg at 92.78% 73.8%,rgba(65,64,62,.4) 0deg,rgba(37,37,35,.4) 360deg),conic-gradient(from -49deg at 85.69% 75.64%,rgba(98,97,97,.3) 0deg,rgba(37,37,37,.3) 360deg),#0a0a0a";

export default async function RegulationsPage() {
  return (
    <div className="font-sans bg-white">
      <Navbar />
      <main className="overflow-x-clip pt-16 lg:pt-20">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative h-72 sm:h-80 flex items-end overflow-hidden bg-[#0a0a0a]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/sample-landing/hero-bg.png')",
            backgroundPosition: "right center",
            backgroundSize: "500px",
            backgroundRepeat: "no-repeat",
            opacity: 0.5,
          }}
        />
        <div className="absolute inset-0" style={{ background: darkGradient }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <FadeUp>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">{"Regulations"}</h1>
            <p className="text-gray-300 text-base max-w-xl leading-relaxed">
              {"We have a range of trading tools to help you manage your trading risk, improve your trading strategies and stay in the know."}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── Regulatory bodies tabs ────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 text-center">
              {"Our approach to compliance"}
            </h2>
            <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
              {"BridgewayTrades follows industry-standard compliance practices — identity verification, anti-money-laundering controls and clear client disclosures — to keep the platform safe and transparent."}
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {practices.map((p, i) => (
              <ZoomIn key={p.head} delay={0.08 * i}>
                <div className="rounded-2xl border border-gray-200 bg-white p-7 h-full flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <p.Icon size={22} className="text-blue-600" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base leading-snug">{p.head}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{p.body}</p>
                  {p.cta && (
                    <Link href={p.href} className="text-sm font-semibold text-blue-600 hover:text-blue-500 no-underline">
                      {p.cta} &rarr;
                    </Link>
                  )}
                </div>
              </ZoomIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compliance CTA ───────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20" style={{ background: darkGradient }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
              {"Trade with confidence"}
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto mb-8">
              {"Compliance is built into how BridgewayTrades works — from verifying every account to publishing clear policies — so you can focus on your trading goals."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 transition-colors no-underline"
              >
                {"Open free account"}
              </Link>
              <Link
                href="/insurance"
                className="inline-block px-8 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors no-underline"
              >
                {"View insurance details"}
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
