import Link from "next/link";
import { Landmark, KeyRound, Lock, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { truncateDescription } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Fund Protection & Insurance",
    alternates: { canonical: "/insurance" },
    description: truncateDescription("Your security is our top priority. Protecting your funds and personal data is of paramount importance to us. That is why we employ the latest security protocols, so you can trade with confidence."),
  };
}
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { FadeUp, ZoomIn } from "@/components/newlanding/motion";

const darkGradient =
  "linear-gradient(transparent 0%,#000 95%),radial-gradient(194.14% 91.43% at 2.43% 88.15%,rgba(10,10,10,.8) 0%,rgba(10,10,10,0) 100%),conic-gradient(from 5deg at 92.78% 73.8%,rgba(65,64,62,.4) 0deg,rgba(37,37,35,.4) 360deg),conic-gradient(from -49deg at 85.69% 75.64%,rgba(98,97,97,.3) 0deg,rgba(37,37,37,.3) 360deg),#0a0a0a";

export default async function InsurancePage() {

  const securityPillars = [
    { head: "Segregated Client Accounts", body: "We maintain separate client accounts without merging company investments. Giving our clients the ultimate investment safety at all times.", Icon: Landmark },
    { head: "Two-Factor Authentication", body: "Protect your account with an authenticator app, so only you can sign in and approve sensitive actions.", Icon: KeyRound },
    { head: "Encrypted Data", body: "Your personal data and account activity are protected with industry-standard encryption, both in transit and at rest.", Icon: Lock },
    { head: "Tier 1 Banking", body: "We want you to have peace of mind when it comes to where your funds are kept, so all our clients' capital is stored in Tier 1 banks.", Icon: ShieldCheck },
  ];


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
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">{"Insurance"}</h1>
            <p className="text-gray-300 text-base max-w-xl leading-relaxed">
              {"Your security is our top priority. Protecting your funds and personal data is of paramount importance to us. That is why we employ the latest security protocols, so you can trade with confidence."}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── Security Pillars ─────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">
              {"How we protect your investments"}
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityPillars.map((pillar, i) => (
              <ZoomIn key={i} delay={0.08 * i}>
                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-7 h-full flex flex-col gap-4 hover:shadow-md transition-shadow">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <pillar.Icon size={22} className="text-blue-600" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base leading-snug">{pillar.head}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{pillar.body}</p>
                </div>
              </ZoomIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Compliance Statement ─────────────────────────────────────────── */}
      <section className="py-16 sm:py-20" style={{ background: darkGradient }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
              {"Secure and transparent"}
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto mb-8">
              {"BridgewayTrades maintains high standards of financial security and transparency, so every transaction on the platform is handled with care."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 transition-colors no-underline"
              >
                {"Start trading safely"}
              </Link>
              <Link
                href="/about"
                className="inline-block px-8 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors no-underline"
              >
                {"Learn more about us"}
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
