"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#eff4ff] dark:bg-linear-to-br dark:from-[#040b1f] dark:via-[#102a5c] dark:to-[#040b1f]">
      {/* Logo */}
      <div className="mb-12">
        <Image
          src="/logos/bridgeways-trades-logo-horizontal-light.svg"
          alt="BridgewayTrades"
          width={401}
          height={118}
          priority
          className="h-14 sm:h-16 md:h-20 w-auto dark:hidden"
        />
        <Image
          src="/logos/bridgeways-trades-logo-horizontal-dark.svg"
          alt="BridgewayTrades"
          width={401}
          height={118}
          priority
          className="hidden h-14 sm:h-16 md:h-20 w-auto dark:block"
        />
      </div>

      {/* Circular Loading Spinner */}
      <div className="relative w-16 h-16 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-[rgba(0,82,255,0.2)]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 dark:border-t-blue-500 animate-spin"></div>
      </div>

      {/* Loading Text */}
      <p className="text-sm sm:text-base font-medium text-gray-600 dark:text-gray-300 animate-pulse">
        Loading...
      </p>
    </div>
  );
}
