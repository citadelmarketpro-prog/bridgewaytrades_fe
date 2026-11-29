"use client";

import { useEffect, useRef, useState } from "react";
import { FadeUp } from "./motion";

const features = [
  {
    head: "Fast, Seamless Navigation",
    body: "The interface is built for speed — switch between markets, charts, and orders in seconds with minimal clicks. Whether you're a beginner or a pro, everything is exactly where you'd expect it to be.",
  },
  {
    head: "Powerful Built-In Charts",
    body: "Analyze the market with interactive charts, technical indicators, and drawing tools — all directly in the platform. No need for third-party tools to stay ahead of the trends.",
  },
  {
    head: "Lightning-Fast Order Execution",
    body: "Place trades instantly with one-click execution and manage them easily with advanced order types like stop-loss and limit orders. Every action is responsive and reliable.",
  },
  {
    head: "Real-Time Data & Smart Alerts",
    body: "Stay in control with live price feeds and customizable alerts. Get notified of price movements or trade activity the moment it happens — no delays, no missed opportunities.",
  },
  {
    head: "Seamless trading with secure funding options",
    body: "Fund your account quickly and securely with a variety of trusted payment methods. Our platform ensures your deposits and withdrawals are processed efficiently, so you can focus on trading with confidence and peace of mind.",
  },
];

export default function FeaturesSection() {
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
    <section className="py-14 sm:py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-16">
          {/* Sticky nav */}
          <nav className="hidden lg:block">
            <ul className="sticky top-28 flex flex-col gap-1 border-l border-gray-300">
              {features.map((f, i) => (
                <li key={f.head}>
                  <button
                    onClick={() => scrollToSection(i)}
                    className={`block w-full text-left pl-5 py-3 -ml-px border-l-2 text-sm font-semibold transition-colors ${
                      active === i
                        ? "border-blue-600 text-gray-900"
                        : "border-transparent text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {f.head}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Stacked content */}
          <div className="flex flex-col gap-16 lg:gap-24">
            {features.map((f, i) => (
              <div
                key={f.head}
                ref={(el) => {
                  sectionRefs.current[i] = el;
                }}
              >
                <FadeUp>
                  <h3 className="text-gray-900 font-extrabold text-2xl sm:text-3xl mt-0 mb-3">{f.head}</h3>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{f.body}</p>
                </FadeUp>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling payment strip */}
      <div
        className="relative overflow-hidden w-full h-28 mt-10"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="animate-scroll-strip hover:paused">
          {[0, 1, 2, 3].map((i) => (
            <img
              key={i}
              src="/sample-landing/strip-b.svg"
              alt=""
              className="h-28 w-auto flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
