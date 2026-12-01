/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
    // Serve AVIF first (smallest, visually lossless for UI screenshots
    // at the quality levels used below), WebP as fallback.
    formats: ['image/avif', 'image/webp'],
    // Every quality value passed to <Image quality={...}> in the codebase
    // must be allow-listed here or the optimizer rejects it (400).
    qualities: [75, 80, 82, 85],
    minimumCacheTTL: 86400,
  },
  experimental: {
    optimizePackageImports: ['three', 'framer-motion', '@react-three/fiber', '@react-three/drei'],
    agentUpgrade: 'security',
  },
  // Baseline hardening. Deliberately no blocking CSP: Next.js, three.js and
  // framer-motion rely on inline styles/scripts that a strict policy would
  // break. These headers carry zero breakage risk for a static portfolio.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self)',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
