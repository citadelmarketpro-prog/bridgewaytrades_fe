import { Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { truncateDescription } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Contact Us",
    alternates: { canonical: "/contact" },
    description: truncateDescription("Have questions or need assistance? Our team is here to help. Reach out to us by email or live chat, and we will respond as soon as possible."),
  };
}
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { FadeUp, ZoomIn } from "@/components/newlanding/motion";

const darkGradient =
  "linear-gradient(transparent 0%,#000 95%),radial-gradient(194.14% 91.43% at 2.43% 88.15%,rgba(10,10,10,.8) 0%,rgba(10,10,10,0) 100%),conic-gradient(from 5deg at 92.78% 73.8%,rgba(65,64,62,.4) 0deg,rgba(37,37,35,.4) 360deg),conic-gradient(from -49deg at 85.69% 75.64%,rgba(98,97,97,.3) 0deg,rgba(37,37,37,.3) 360deg),#0a0a0a";



export default async function ContactPage() {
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
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">{"Contact Us"}</h1>
            <p className="text-gray-300 text-base max-w-xl leading-relaxed">
              {"Have questions or need assistance? Our team is here to help. Reach out to us by email or live chat, and we will respond as soon as possible."}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── Contact channels ─────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">{"Get in Touch"}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ZoomIn>
              <a
                href="mailto:support@bridgewaystrade.com"
                className="group rounded-2xl border border-gray-100 bg-gray-50 p-8 h-full flex flex-col gap-4 hover:shadow-md transition-shadow no-underline"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Mail size={22} className="text-blue-600" strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-gray-900 text-base">Email support</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Send us your question and our support team will reply by email.
                </p>
                <span className="text-sm font-semibold text-blue-600 group-hover:text-blue-500 break-all">
                  support@bridgewaystrade.com
                </span>
              </a>
            </ZoomIn>
            <ZoomIn delay={0.08}>
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 h-full flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <MessageCircle size={22} className="text-blue-600" strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-gray-900 text-base">Live chat</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Use the chat button at the bottom-right of any page to talk to our support team directly.
                </p>
              </div>
            </ZoomIn>
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
