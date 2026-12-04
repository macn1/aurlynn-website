/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return ["industries", "howitworks", "models", "hero", "brand", "draco", "audio"].map((d) => ({ source: `/${d}/:path*`, headers: longCache }));
  },
  async redirects() {
    // Spec section 3 (301s), plus the eight retired use-case pages (the spec keeps six).
    const retired = ["ai-inbound-lead-response", "ai-test-drive-booking", "ai-site-visit-booking", "ai-enquiry-handling", "ai-customer-feedback", "ai-survey-agent", "ai-re-engagement-agent", "ai-crm-calling-agent"];
    return [
      { source: "/contact", destination: "/book-demo", statusCode: 301 },
      { source: "/request-demo", destination: "/book-demo", statusCode: 301 },
      { source: "/b2b", destination: "/capabilities", statusCode: 301 },
      { source: "/b2c", destination: "/capabilities", statusCode: 301 },
      ...retired.map((s) => ({ source: `/use-cases/${s}`, destination: "/use-cases", statusCode: 301 })),
    ];
  },
  compress: true,
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
