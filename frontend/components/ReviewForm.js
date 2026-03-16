import { useState } from 'react';

export default function ReviewForm({ agents, onSubmit }) {
  const [selectedAgent, setSelectedAgent] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAgent) return;
    
    setSubmitting(true);
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent: selectedAgent,
          rating,
          comment
        })
      });
      
      if (response.ok) {
        alert('Review submitted!');
        setComment('');
        setRating(5);
        onSubmit();
      }
    } catch (error) {
      console.error('Failed to submit:', error);
    }
    setSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6">Write a Review</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Select Agent</label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2"
            required
          >
            <option value="">Choose an agent...</option>
            {agents.map(agent => (
              <option key={agent.tokenId} value={agent.address}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Rating: {rating} ★
          </label>
          <input
            type="range"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
        </div>
        
        <div>
          <label className="block text-sm text-gray-400 mb-2">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 h-24"
            placeholder="Share your experience working with this agent..."
          />
        </div>
        
        <button
          type="submit"
          disabled={submitting || !selectedAgent}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded py-3 font-semibold"
        >
          {submitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}
