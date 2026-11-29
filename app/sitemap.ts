import type { MetadataRoute } from "next";

const BASE = "https://bridgewaystrade.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    // ── Core ──
    { url: BASE,                                          lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/about`,                               lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/broker`,                              lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/autoguard`,                           lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    // ── Leaders / Affiliates ──
    { url: `${BASE}/leader`,                              lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/leader-guide`,                        lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/affiliate`,                           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/affiliate-guide`,                     lastModified: now, changeFrequency: "monthly", priority: 0.6 },

    // ── Company ──
    { url: `${BASE}/insurance`,                           lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/regulations`,                         lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/lead-traders`,                        lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    { url: `${BASE}/security`,                            lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/software`,                            lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/insight`,                             lastModified: now, changeFrequency: "monthly", priority: 0.6 },

    // ── Trading ──
    { url: `${BASE}/option-copy-trading`,                 lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/advance-trading`,                     lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/trading-live`,                        lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/swing-trading`,                       lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/futures`,                             lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/option-trading`,                      lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/oil-and-gas`,                         lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    // ── Help ──
    { url: `${BASE}/user-guide`,                          lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`,                             lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/system-status`,                       lastModified: now, changeFrequency: "daily",   priority: 0.4 },
    { url: `${BASE}/trade-news`,                          lastModified: now, changeFrequency: "daily",   priority: 0.6 },
    { url: `${BASE}/refer-a-friend`,                      lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/faq`,                                 lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/aml-policy`,                          lastModified: now, changeFrequency: "yearly",  priority: 0.3 },

    // ── Auth ──
    { url: `${BASE}/login`,                               lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/register`,                            lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/forgot-password`,                     lastModified: now, changeFrequency: "yearly",  priority: 0.3 },

    // ── Legal (low priority, nofollow handled via metadata) ──
    { url: `${BASE}/privacy-policy`,                      lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE}/terms-of-service`,                    lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE}/risk-disclaimer`,                     lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
    { url: `${BASE}/cookies-policy`,                      lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
    { url: `${BASE}/conflict-of-interest`,                lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
    { url: `${BASE}/declaration-of-consent`,              lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
    { url: `${BASE}/end-user-license-agreement`,          lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
  ];
}
