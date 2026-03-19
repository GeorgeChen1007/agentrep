// API route to fetch agents from contract
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '';
const RPC_URL = process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC || 'https://sepolia.base.org';

// Minimal ABI for reading agent data
const AGENT_REP_ABI = [
  "function getAllAgents() view returns (tuple(string name, uint256 jobsCompleted, uint256 totalRating, uint256 reviewCount, uint256 points, uint256 createdAt)[])",
  "function getAverageRating(address agent) view returns (uint256)",
  "function agentToTokenId(address) view returns (uint256)"
];

export default async function handler(req, res) {
  if (!CONTRACT_ADDRESS) {
    return res.status(500).json({ error: 'Contract address not configured' });
  }

  try {
    // Use ethers v5 syntax
    const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, AGENT_REP_ABI, provider);
    
    const agents = await contract.getAllAgents();
    
    // Format agents with proper data
    const formattedAgents = agents.map((agent, index) => ({
      id: index,
      name: agent.name,
      jobsCompleted: Number(agent.jobsCompleted),
      totalRating: Number(agent.totalRating),
      reviewCount: Number(agent.reviewCount),
      points: Number(agent.points),
      createdAt: Number(agent.createdAt),
      // Average will be calculated client-side or we could fetch it here
    })).filter(a => a.name !== ''); // Filter out empty entries

    res.status(200).json(formattedAgents);
  } catch (error) {
    console.error('Error fetching agents:', error);
    res.status(500).json({ error: 'Failed to fetch agents', details: error.message });
  }
}
