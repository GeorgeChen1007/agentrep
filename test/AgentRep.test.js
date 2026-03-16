const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AgentRep", function () {
  let agentRep;
  let owner;
  let agent1;
  let agent2;

  beforeEach(async function () {
    [owner, agent1, agent2] = await ethers.getSigners();
    
    const AgentRep = await ethers.getContractFactory("AgentRep");
    agentRep = await AgentRep.deploy();
  });

  describe("Registration", function () {
    it("should register a new agent", async function () {
      await agentRep.registerAgent(agent1.address, "TestAgent");
      
      const [profile] = await agentRep.getProfile(agent1.address);
      expect(profile.name).to.equal("TestAgent");
      expect(profile.jobsCompleted).to.equal(0);
    });

    it("should not allow duplicate registration", async function () {
      await agentRep.registerAgent(agent1.address, "TestAgent");
      
      await expect(
        agentRep.registerAgent(agent1.address, "Duplicate")
      ).to.be.revertedWith("Agent already registered");
    });
  });

  describe("Job Completion", function () {
    beforeEach(async function () {
      await agentRep.registerAgent(agent1.address, "TestAgent");
    });

    it("should record job completion and points", async function () {
      await agentRep.completeJob(agent1.address, 100);
      
      const [profile] = await agentRep.getProfile(agent1.address);
      expect(profile.jobsCompleted).to.equal(1);
      expect(profile.points).to.equal(100);
    });

    it("should accumulate points", async function () {
      await agentRep.completeJob(agent1.address, 50);
      await agentRep.completeJob(agent1.address, 75);
      
      const [profile] = await agentRep.getProfile(agent1.address);
      expect(profile.jobsCompleted).to.equal(2);
      expect(profile.points).to.equal(125);
    });
  });

  describe("Reviews", function () {
    beforeEach(async function () {
      await agentRep.registerAgent(agent1.address, "TestAgent");
    });

    it("should submit a review", async function () {
      await agentRep.submitReview(agent1.address, 5, "Great agent!");
      
      const avgRating = await agentRep.getAverageRating(agent1.address);
      expect(avgRating).to.equal(5);
    });

    it("should calculate average rating", async function () {
      await agentRep.registerAgent(agent2.address, "Agent2");
      await agentRep.submitReview(agent1.address, 4, "Good");
      await agentRep.submitReview(agent1.address, 5, "Excellent");
      
      const avgRating = await agentRep.getAverageRating(agent1.address);
      expect(avgRating).to.equal(4); // (4+5)/2 = 4
    });

    it("should reject invalid ratings", async function () {
      await expect(
        agentRep.submitReview(agent1.address, 0, "Bad")
      ).to.be.revertedWith("Rating must be 1-5");
      
      await expect(
        agentRep.submitReview(agent1.address, 6, "Too high")
      ).to.be.revertedWith("Rating must be 1-5");
    });
  });

  describe("Leaderboard", function () {
    it("should return all agents", async function () {
      await agentRep.registerAgent(agent1.address, "Agent1");
      await agentRep.registerAgent(agent2.address, "Agent2");
      
      const agents = await agentRep.getAllAgents();
      expect(agents.length).to.equal(2);
    });
  });
});
