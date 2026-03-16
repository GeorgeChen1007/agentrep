// AgentRep contract configuration
// Update this after deployment
export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '';
export const NETWORK_NAME = process.env.NEXT_PUBLIC_NETWORK_NAME || 'base-sepolia';

// RPC URLs for different networks
export const RPC_URLS = {
  'base-mainnet': process.env.NEXT_PUBLIC_BASE_RPC || 'https://mainnet.base.org',
  'base-sepolia': process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC || 'https://sepolia.base.org',
};
