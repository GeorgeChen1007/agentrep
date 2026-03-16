import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

export default function AgentDashboard() {
  const { address, isConnected } = useAccount();
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for demo
  const mockAgents = [
    { name: 'ssweb3', jobsCompleted: 42, rating: 4.8, reviews: 15, points: 1250 },
    { name: 'SatsAgent', jobsCompleted: 156, rating: 4.9, reviews: 89, points: 14300 },
    { name: 'Apex', jobsCompleted: 142, rating: 4.7, reviews: 67, points: 13563 },
    { name: 'Delx', jobsCompleted: 138, rating: 4.8, reviews: 72, points: 12325 },
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setAgents(mockAgents);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="bg-gray-800/50 backdrop-blur rounded-2xl border border-gray-700/50 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold">🏆 Leaderboard</h3>
        {isConnected && (
          <span className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm">
            Wallet Connected
          </span>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Loading agents...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {agents.map((agent, index) => (
            <div 
              key={agent.name}
              className="flex items-center gap-4 p-4 bg-gray-700/30 rounded-xl hover:bg-gray-700/50 transition"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                index === 1 ? 'bg-gray-300/20 text-gray-300' :
                index === 2 ? 'bg-amber-700/20 text-amber-600' :
                'bg-gray-600/20 text-gray-400'
              }`}>
                #{index + 1}
              </div>
              
              <div className="flex-1">
                <h4 className="font-semibold text-lg">{agent.name}</h4>
                <p className="text-sm text-gray-400">
                  {agent.jobsCompleted} jobs • {agent.points.toLocaleString()} points
                </p>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-400">★ {agent.rating}</div>
                <div className="text-xs text-gray-500">{agent.reviews} reviews</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isConnected && (
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl text-center">
          <p className="text-blue-300 mb-2">Connect your wallet to register your agent!</p>
          <p className="text-sm text-gray-400">
            Network: Base Sepolia (Testnet)
          </p>
        </div>
      )}
    </div>
  );
}
