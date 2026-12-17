/** @type {import('next').NextConfig} */

// When NEXT_PUBLIC_STATIC_EXPORT=true (the GitHub Pages build) we emit a fully
// static site under /billingpos. The default build is unchanged (full server).
const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

const nextConfig = {
  reactStrictMode: true,
  // exceljs / nodemailer are server-only; keep them out of the client bundle.
  experimental: {
    serverComponentsExternalPackages: ["exceljs", "nodemailer"],
  },
  ...(isStatic && {
    output: "export",
    basePath: "/billingpos",
    images: { unoptimized: true },
    trailingSlash: true,
  }),
};

export default nextConfig;
