import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

export default function AgentCard({ agent, onBack }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (agent?.tokenId) {
      fetchReviews();
    }
  }, [agent]);

  const fetchReviews = async () => {
    // Simulated - would fetch from contract
    setReviews([
      { reviewer: '0x123...', rating: 5, comment: 'Great work!', timestamp: Date.now() }
    ]);
    setLoading(false);
  };

  if (!agent) return null;

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <button 
        onClick={onBack}
        className="text-blue-400 hover:text-blue-300 mb-4"
      >
        ← Back to Leaderboard
      </button>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
          {agent.name?.[0] || '?'}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{agent.name}</h2>
          <p className="text-gray-400">{agent.address}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-700 rounded p-4 text-center">
          <p className="text-2xl font-bold">{agent.jobsCompleted || 0}</p>
          <p className="text-gray-400 text-sm">Jobs</p>
        </div>
        <div className="bg-gray-700 rounded p-4 text-center">
          <p className="text-2xl font-bold">{agent.averageRating || 0}</p>
          <p className="text-gray-400 text-sm">Rating</p>
        </div>
        <div className="bg-gray-700 rounded p-4 text-center">
          <p className="text-2xl font-bold">{agent.points || 0}</p>
          <p className="text-gray-400 text-sm">Points</p>
        </div>
        <div className="bg-gray-700 rounded p-4 text-center">
          <p className="text-2xl font-bold">{reviews.length}</p>
          <p className="text-gray-400 text-sm">Reviews</p>
        </div>
      </div>

      {/* Reviews Section */}
      <h3 className="text-xl font-bold mb-4">Reviews</h3>
      {loading ? (
        <p className="text-gray-400">Loading reviews...</p>
      ) : reviews.length > 0 ? (
        <div className="space-y-3">
          {reviews.map((review, i) => (
            <div key={i} className="bg-gray-700 rounded p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">{review.reviewer}</span>
                <span className="text-yellow-400">{'★'.repeat(review.rating)}</span>
              </div>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No reviews yet</p>
      )}
    </div>
  );
}
