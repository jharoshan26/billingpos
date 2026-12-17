/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // exceljs / nodemailer are server-only; keep them out of the client bundle.
  experimental: {
    serverComponentsExternalPackages: ["exceljs", "nodemailer"],
  },
};

export default nextConfig;
