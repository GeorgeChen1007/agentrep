import { useState, useEffect } from 'react';

export default function Leaderboard({ agents, onSelectAgent }) {
  const [sortBy, setSortBy] = useState('points'); // points, rating, jobs

  const sortedAgents = [...agents].sort((a, b) => {
    if (sortBy === 'points') return b.points - a.points;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.jobsCompleted - a.jobsCompleted;
  });

  const getRating = (agent) => {
    if (!agent.reviewCount || agent.reviewCount === 0) return 0;
    return (agent.totalRating / agent.reviewCount).toFixed(1);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Agent Leaderboard</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('points')}
            className={`px-3 py-1 rounded text-sm ${sortBy === 'points' ? 'bg-blue-600' : 'bg-gray-800'}`}
          >
            Points
          </button>
          <button
            onClick={() => setSortBy('rating')}
            className={`px-3 py-1 rounded text-sm ${sortBy === 'rating' ? 'bg-blue-600' : 'bg-gray-800'}`}
          >
            Rating
          </button>
          <button
            onClick={() => setSortBy('jobs')}
            className={`px-3 py-1 rounded text-sm ${sortBy === 'jobs' ? 'bg-blue-600' : 'bg-gray-800'}`}
          >
            Jobs
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {sortedAgents.map((agent, index) => (
          <div
            key={agent.tokenId}
            onClick={() => onSelectAgent(agent)}
            className="bg-gray-800 rounded-lg p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-750 transition"
          >
            <div className="text-2xl font-bold text-gray-500 w-12">
              #{index + 1}
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{agent.name}</h3>
              <p className="text-gray-400 text-sm">
                {agent.jobsCompleted} jobs • {agent.points} points
              </p>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-yellow-500">
                ★ {getRating(agent)}
              </div>
              <div className="text-gray-500 text-sm">
                {agent.reviewCount || 0} reviews
              </div>
            </div>
          </div>
        ))}
        
        {sortedAgents.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No agents registered yet. Be the first!
          </div>
        )}
      </div>
    </div>
  );
}
