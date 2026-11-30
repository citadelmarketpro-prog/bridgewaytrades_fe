import Image from "next/image";
import { FadeUp } from "./motion";

const PARTNERS = [
  { name: "Saxo Bank", src: "/svg_financials/broker9.svg" },
  { name: "IG Group", src: "/svg_financials/broker10.svg" },
  { name: "Interactive Brokers", src: "/svg_financials/broker1.svg" },
  { name: "Charles Schwab", src: "/svg_financials/broker2.svg" },
  { name: "Fidelity", src: "/svg_financials/broker3.svg" },
  { name: "AvaTrade", src: "/svg_financials/broker8.svg" },
  { name: "TD Ameritrade", src: "/svg_financials/broker4.svg" },
  { name: "BlackBull", src: "/svg_financials/broker5.svg" },
  { name: "eToro", src: "/svg_financials/broker7.svg" },
];

const EDGE_FADE = "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

export default function FundsTrustSection() {
  return (
    <section className="bg-[#f1f4f9] py-14 sm:py-20">
      <div className="mx-auto max-w-275 px-4 sm:px-6">
        <FadeUp className="overflow-hidden rounded-[24px] bg-white px-5 py-10 text-center shadow-sm sm:rounded-[32px] sm:px-8 sm:py-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 sm:text-[12px]">
            Your funds are held in top-tier institutions
          </p>
          <p className="mx-auto mt-4 max-w-140 rounded bg-[#f1f4f9] px-3 py-1 text-[13px] text-gray-600 sm:text-[14px]">
            BridgewayTrades works with globally renowned banking partners including:
          </p>

          <div
            className="group relative mt-8 overflow-hidden"
            style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
          >
            <div className="flex w-max animate-marquee items-center gap-12 group-hover:paused sm:gap-16">
              {[...PARTNERS, ...PARTNERS].map((p, i) => (
                <div
                  key={`${p.name}-${i}`}
                  className="flex h-10 shrink-0 items-center"
                  aria-hidden={i >= PARTNERS.length || undefined}
                >
                  <Image
                    src={p.src}
                    alt={p.name}
                    width={151}
                    height={55}
                    unoptimized
                    loading="eager"
                    className="h-7 w-auto object-contain sm:h-9"
                  />
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
