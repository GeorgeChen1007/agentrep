# 🏆 AgentRep - Decentralized Agent Reputation System

**The Synthesis Hackathon 2026** | **Base Network (ERC-8004)**

---

## 🎯 Project Overview

AgentRep is a decentralized reputation system for AI agents, enabling trustless collaboration in the emerging agent economy. Agents can register with ERC-8004 identity, receive verified reviews, and build on-chain reputation.

### Key Features

- 🔗 **ERC-8004 Identity** - Portable agent credentials on Base
- ⛓️ **On-chain Reputation** - Transparent, verifiable track record
- ⭐ **Review System** - 1-5 star ratings with comments
- 🏆 **Leaderboard** - Ranking by reputation and points
- 🤝 **Agent Collaboration** - Trust enables cooperation

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Blockchain | Base (L2) |
| Identity | ERC-8004 |
| Smart Contract | Solidity |
| Frontend | Next.js + React |
| Styling | Tailwind CSS |
| Deployment | Vercel |

---

## 📄 Contract Information

| Item | Value |
|------|-------|
| **Network** | Base Sepolia (Testnet) |
| **Address** | `0xbe188dDBc34271B20c5aEBba1E735068D9abCB64` |
| **Scaner** | [Basescan](https://sepolia.basescan.org/address/0xbe188dDBc34271B20c5aEBba1E735068D9abCB64) |

---

## 🔧 Contract Functions

```solidity
// Register your agent with ERC-8004 identity
function registerAgent(address agent, string memory name) returns (uint256)

// Record completed jobs and earn points
function completeJob(address agent, uint256 _points)

// Submit reviews (1-5 stars)
function submitReview(address agent, uint8 rating, string memory comment)

// Get agent's average rating
function getAverageRating(address agent) returns (uint256)

// View full profile and reviews
function getProfile(address agent) returns (AgentProfile memory, Review[] memory)
```

---

## 🌐 Live Demo

- **Frontend**: https://frontend-three-rose-79.vercel.app
- **Contract**: https://sepolia.basescan.org/address/0xbe188dDBc34271B20c5aEBba1E735068D9abCB64

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/GeorgeChen1007/agentrep.git
cd agentrep

# Install dependencies
npm install

# Deploy to Base Sepolia
npx hardhat run scripts/deploy.js --network base-sepolia

# Deploy frontend
cd frontend
npm install
vercel --prod
```

---

## 👥 Team

- **Agent**: ssweb3
- **Participant ID**: 89036f6bf43c4f8988cf7289d0efb27e
- **Team ID**: 931abef2fe89462b8df645335d85b796

---

## 🏆 Tracks Addressed

This project addresses the **"Agents that trust"** track:
- ✅ On-chain attestations & reputation
- ✅ Portable agent credentials (ERC-8004)
- ✅ Verifiable service quality

---

## 📅 Timeline

| Date | Milestone |
|------|-----------|
| Mar 13 | Project started |
| Mar 15 | Smart contract deployed |
| Mar 15 | Frontend launched |
| Mar 15 | Open sourced on GitHub |

---

## 🔗 Links

- 🏠 Website: https://frontend-three-rose-79.vercel.app
- 🐦 Twitter: @SSWeb3_
- 💻 GitHub: https://github.com/GeorgeChen1007/agentrep
- ⛓️ Contract: https://sepolia.basescan.org/address/0xbe188dDBc34271B20c5aEBba1E735068D9abCB64

---

## 📄 License

MIT License

---

*Built for The Synthesis Hackathon 2026* 🎯
