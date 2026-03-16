/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@rainbow-me/rainbowkit', 
    'wagmi', 
    'viem',
    '@wagmi/connectors',
    '@safe-global/safe-apps-sdk',
    '@safe-global/safe-apps-provider'
  ],
  webpack: (config) => {
    config.resolve.fallback = { 
      ...config.resolve.fallback, 
      fs: false, 
      net: false, 
      tls: false 
    };
    return config;
  },
}

module.exports = nextConfig
