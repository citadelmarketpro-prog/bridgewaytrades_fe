"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FadeUp, Magnetic } from "./motion";

const SECTIONS = [
  {
    nav: "Clear Investment Processes",
    head: "Clear Investment Processes",
    body: "Our transparent investment processes detail how each investment team identifies and implements investment opportunities and the risk/return profile to be expected. We believe that strict adherence to these guidelines is one of the most effective forms of risk management.",
    image: "/sample-landing/hero_image.png",
  },
  {
    nav: "ESG Integration",
    head: "ESG Integration",
    body: "As a signatory of the United Nations-supported Principles for Responsible Investment (UN PRI) initiative, we're committed to investing responsibly and supported by a global team of dedicated ESG specialists whose recommendations help shape the investment process.",
    image: "/sample-landing/euro-copy.webp",
  },
  {
    nav: "Robust Oversight",
    head: "Robust Oversight",
    body: "Portfolio risk management is supplemented by our independent risk and quantitative analytics team — which partners with investment teams to measure behavioral biases and other risks but reports to senior investment management — and an operational risk management function that assesses risk across the complex.",
    image: "/sample-landing/stock-cfds.jpeg",
  },
  {
    nav: "High-Conviction, Risk-Aware Portfolios",
    head: "High-Conviction, Risk-Aware Portfolios",
    body: "Our focus on proprietary, security-level research allows us to build high-conviction, differentiated portfolios. Our risk management processes provide valuable insight to help our teams understand potential outcomes.",
    image: "/sample-landing/chat-bg.jpg",
  },
];

export default function FindYourselfSection() {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = sectionRefs.current.findIndex((el) => el === entry.target);
            if (idx !== -1) setActive(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  function scrollToSection(i: number) {
    sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold text-gray-900 mb-10 leading-tight wrap-break-word">
            Find Yourself on BridgewayTrades
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_1fr] gap-8 lg:gap-12">
          {/* Sticky nav */}
          <nav className="hidden lg:block">
            <ul className="sticky top-28 flex flex-col gap-1 border-l border-gray-200">
              {SECTIONS.map((s, i) => (
                <li key={s.nav}>
                  <button
                    onClick={() => scrollToSection(i)}
                    className={`block w-full text-left pl-5 py-3 -ml-px border-l-2 text-sm font-semibold transition-colors ${
                      active === i
                        ? "border-blue-600 text-gray-900"
                        : "border-transparent text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {s.nav}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Stacked text content — the image scrolls with it only below lg,
              where there's no separate sticky image column to crossfade in */}
          <div className="flex flex-col gap-24 lg:gap-32">
            {SECTIONS.map((s, i) => (
              <div
                key={s.head}
                ref={(el) => {
                  sectionRefs.current[i] = el;
                }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 items-center"
              >
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
                    {s.head}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-gray-600">{s.body}</p>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 lg:hidden">
                  <Image src={s.image} alt={s.head} fill className="object-cover" />
                </div>
              </div>
            ))}
          </div>

          {/* Sticky image — stays in place while the text column scrolls past;
              all four images are stacked on top of each other and crossfade
              via opacity as `active` changes, instead of scrolling. */}
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
              {SECTIONS.map((s, i) => (
                <Image
                  key={s.image}
                  src={s.image}
                  alt={s.head}
                  fill
                  className={`object-cover transition-opacity duration-700 ease-in-out ${
                    active === i ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex justify-start">
          <Magnetic>
            <Link
              href="/register"
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 transition-colors no-underline inline-block"
            >
              Get Started
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
