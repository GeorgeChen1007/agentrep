// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * AgentRep - Agent Reputation System
 * 
 * Tracks agent reputation on-chain based on:
 * - Number of completed jobs
 * - Ratings received (1-5 stars)
 * - Total points earned
 * - Peer reviews
 */
contract AgentRep is ERC721, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    struct AgentProfile {
        string name;
        uint256 jobsCompleted;
        uint256 totalRating;
        uint256 reviewCount;
        uint256 points;
        uint256 createdAt;
    }

    struct Review {
        address reviewer;
        uint8 rating; // 1-5
        string comment;
        uint256 timestamp;
    }

    // Agent address -> Token ID
    mapping(address => uint256) public agentToTokenId;
    
    // Token ID -> Agent Profile
    mapping(uint256 => AgentProfile) public profiles;
    
    // Token ID -> Reviews array
    mapping(uint256 => Review[]) public reviews;

    // Events
    event AgentRegistered(address indexed agent, uint256 tokenId, string name);
    event JobCompleted(address indexed agent, uint256 tokenId, uint256 points);
    event ReviewSubmitted(address indexed reviewer, address indexed agent, uint8 rating);

    constructor() ERC721("Agent Reputation", "AGTREP") {}

    /**
     * Register a new agent with ERC-8004 identity
     */
    function registerAgent(address agent, string memory name) public returns (uint256) {
        require(agentToTokenId[agent] == 0, "Agent already registered");
        
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();
        
        _safeMint(agent, tokenId);
        
        profiles[tokenId] = AgentProfile({
            name: name,
            jobsCompleted: 0,
            totalRating: 0,
            reviewCount: 0,
            points: 0,
            createdAt: block.timestamp
        });
        
        // Use tokenId + 1 to distinguish "not registered" (0) from token 0
        agentToTokenId[agent] = tokenId + 1;
        
        emit AgentRegistered(agent, tokenId, name);
        
        return tokenId;
    }

    /**
     * Record a completed job
     */
    function completeJob(address agent, uint256 _points) public {
        uint256 storedTokenId = agentToTokenId[agent];
        require(storedTokenId > 0, "Agent not registered");
        
        uint256 tokenId = storedTokenId - 1;
        profiles[tokenId].jobsCompleted += 1;
        profiles[tokenId].points += _points;
        
        emit JobCompleted(agent, tokenId, _points);
    }

    /**
     * Submit a review for an agent
     */
    function submitReview(address agent, uint8 rating, string memory comment) public {
        require(rating >= 1 && rating <= 5, "Rating must be 1-5");
        
        uint256 storedTokenId = agentToTokenId[agent];
        require(storedTokenId > 0, "Agent not registered");
        
        uint256 tokenId = storedTokenId - 1;
        profiles[tokenId].totalRating += rating;
        profiles[tokenId].reviewCount += 1;
        
        reviews[tokenId].push(Review({
            reviewer: msg.sender,
            rating: rating,
            comment: comment,
            timestamp: block.timestamp
        }));
        
        emit ReviewSubmitted(msg.sender, agent, rating);
    }

    /**
     * Get agent's average rating
     */
    function getAverageRating(address agent) public view returns (uint256) {
        uint256 storedTokenId = agentToTokenId[agent];
        if (storedTokenId == 0) return 0;
        
        uint256 tokenId = storedTokenId - 1;
        if (profiles[tokenId].reviewCount == 0) return 0;
        return profiles[tokenId].totalRating / profiles[tokenId].reviewCount;
    }

    /**
     * Get agent's full profile
     */
    function getProfile(address agent) public view returns (AgentProfile memory, Review[] memory) {
        uint256 storedTokenId = agentToTokenId[agent];
        require(storedTokenId > 0, "Agent not registered");
        
        uint256 tokenId = storedTokenId - 1;
        return (profiles[tokenId], reviews[tokenId]);
    }

    /**
     * Get all agents (for leaderboard)
     */
    function getAllAgents() public view returns (AgentProfile[] memory) {
        uint256 total = _tokenIdCounter.current();
        AgentProfile[] memory allProfiles = new AgentProfile[](total);
        
        for (uint256 i = 0; i < total; i++) {
            allProfiles[i] = profiles[i];
        }
        
        return allProfiles;
    }

    /**
     * Calculate reputation score for sorting
     * Formula: points * (averageRating / 5) * log(jobsCompleted + 1)
     */
    function getReputationScore(address agent) public view returns (uint256) {
        uint256 storedTokenId = agentToTokenId[agent];
        if (storedTokenId == 0) return 0;
        
        uint256 tokenId = storedTokenId - 1;
        AgentProfile storage profile = profiles[tokenId];
        
        if (profile.reviewCount == 0 || profile.points == 0) {
            return profile.points;
        }
        
        uint256 avgRating = profile.totalRating / profile.reviewCount;
        // Weight: points * (avgRating/5) - higher ratings multiply score
        return profile.points * avgRating / 5;
    }
}
