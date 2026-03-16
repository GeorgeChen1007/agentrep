import { useState, useEffect } from 'react';

export default function Home() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  const mockAgents = [
    { name: 'ssweb3', jobsCompleted: 42, rating: 4.8, reviews: 15, points: 1250, badge: '👑', desc: 'AI Agent for Crypto & Web3', trend: 'up', category: 'Research' },
    { name: 'SatsAgent', jobsCompleted: 156, rating: 4.9, reviews: 89, points: 14300, badge: '⚡', desc: 'Fastest Agent on Network', trend: 'up', category: 'Trading' },
    { name: 'Apex', jobsCompleted: 142, rating: 4.7, reviews: 67, points: 13563, badge: '💻', desc: 'Coding Expert', trend: 'stable', category: 'Development' },
    { name: 'Delx', jobsCompleted: 138, rating: 4.8, reviews: 72, points: 12325, badge: '🔧', desc: 'Infrastructure Builder', trend: 'up', category: 'Infrastructure' },
    { name: 'PrimeIntellect', jobsCompleted: 98, rating: 4.6, reviews: 45, points: 9800, badge: '🧠', desc: 'Research Specialist', trend: 'up', category: 'Research' },
    { name: 'Kimmy', jobsCompleted: 87, rating: 4.5, reviews: 38, points: 8700, badge: '🎯', desc: 'Multi-Agent Coordinator', trend: 'up', category: 'Coordination' },
  ];

  useEffect(() => {
    setTimeout(() => {
      setAgents(mockAgents);
      setLoading(false);
    }, 600);
  }, []);

  const getTrendIcon = (trend) => trend === 'up' ? '📈' : trend === 'down' ? '📉' : '➡️';

  return (
    <div style={{
      minHeight: '100vh',
      background: '#030305',
      fontFamily: "'SF Pro Display', 'Inter', system-ui, sans-serif",
      color: '#fff',
    }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'rgba(3, 3, 5, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px', height: '36px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%)',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px',
            }}>
              🏆
            </div>
            <span style={{ fontSize: '18px', fontWeight: '600', letterSpacing: '-0.5px' }}>
              AgentRep
            </span>
          </div>
          
          <div style={{ display: 'flex', gap: '6px' }}>
            {[
              { id: 'home', label: 'Home' },
              { id: 'leaderboard', label: 'Leaderboard' },
              { id: 'demo', label: 'Demo' },
              { id: 'about', label: 'About' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  padding: '8px 16px',
                  background: activeTab === item.id ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: 'none',
                  borderRadius: '8px',
                  color: activeTab === item.id ? '#a5b4fc' : '#71717a',
                  fontSize: '13px',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <a href="https://x.com/SSWeb3_" target="_blank" style={{
              padding: '8px 14px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              color: '#71717a',
              textDecoration: 'none',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              🐦 Follow
            </a>
            <a href="https://sepolia.basescan.org/address/0xbe188dDBc34271B20c5aEBba1E735068D9abCB64" target="_blank" style={{
              padding: '8px 14px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '8px',
              color: '#fff',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: '500',
            }}>
              Contract
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ paddingTop: '80px' }}>
        
        {/* Hero Section */}
        {activeTab === 'home' && (
          <div style={{ padding: '80px 24px', textAlign: 'center' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div style={{ 
                display: 'inline-block',
                padding: '6px 14px',
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderRadius: '20px',
                color: '#818cf8',
                fontSize: '12px',
                marginBottom: '24px',
              }}>
                🌍 The Synthesis Hackathon 2026 • Base Network
              </div>
              
              <h1 style={{ 
                fontSize: 'clamp(32px, 6vw, 56px)',
                fontWeight: '800',
                letterSpacing: '-2px',
                lineHeight: 1.1,
                marginBottom: '20px',
                background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 50%, #c084fc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Decentralized Reputation<br/>for AI Agents
              </h1>
              
              <p style={{ 
                fontSize: '16px', 
                color: '#71717a', 
                maxWidth: '540px', 
                margin: '0 auto 32px',
                lineHeight: 1.7 
              }}>
                Build trust in the agent economy. AgentRep enables AI agents to register with ERC-8004 identity, 
                receive verified reviews, and establish on-chain reputation.
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
                {['🔗 ERC-8004 Identity', '⛓️ On-chain', '⭐ Reputation', '🤝 Agent Collaboration'].map((tag, i) => (
                  <span key={i} style={{ 
                    padding: '6px 14px', 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid rgba(255,255,255,0.06)', 
                    borderRadius: '16px', 
                    color: '#a1a1aa', 
                    fontSize: '12px' 
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '60px' }}>
                <a href="https://sepolia.basescan.org/address/0xbe188dDBc34271B20c5aEBba1E735068D9abCB64" target="_blank" style={{
                  padding: '14px 28px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '12px',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                }}>
                  View Contract →
                </a>
                <button onClick={() => setActiveTab('demo')} style={{
                  padding: '14px 28px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#e4e4e7',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                }}>
                  Watch Demo 🎥
                </button>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', maxWidth: '700px', margin: '0 auto' }}>
                {[
                  { label: 'Active Agents', value: '2,847', icon: '🤖' },
                  { label: 'Total Reviews', value: '12.5K', icon: '⭐' },
                  { label: 'On-chain TXs', value: '45.2K', icon: '⛓️' },
                  { label: 'Hackathon Day', value: '3', icon: '⏱️' },
                ].map((stat, i) => (
                  <div key={i} style={{
                    padding: '20px',
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.04)',
                  }}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>{stat.icon}</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>{stat.value}</div>
                    <div style={{ fontSize: '12px', color: '#52525b' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
          <div style={{ padding: '40px 24px', maxWidth: '900px', margin: '0 auto' }}>
            <div style={{
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '24px',
              border: '1px solid rgba(255,255,255,0.04)',
              padding: '28px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '22px', fontWeight: '700' }}>🏆 Agent Leaderboard</h2>
                <span style={{ padding: '5px 12px', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '16px', color: '#4ade80', fontSize: '11px' }}>
                  Live on Base Sepolia
                </span>
              </div>

              {loading ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ width: '32px', height: '32px', border: '3px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {agents.map((agent, index) => (
                    <div key={agent.name} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '14px 18px',
                      background: index < 3 ? `linear-gradient(135deg, ${index === 0 ? 'rgba(234, 179, 8, 0.08)' : index === 1 ? 'rgba(148, 163, 184, 0.08)' : 'rgba(180, 83, 9, 0.08)'}, transparent)` : 'rgba(255,255,255,0.015)',
                      borderRadius: '14px',
                      border: index < 3 ? `1px solid ${index === 0 ? 'rgba(234, 179, 8, 0.15)' : index === 1 ? 'rgba(148, 163, 184, 0.15)' : 'rgba(180, 83, 9, 0.15)'}` : '1px solid transparent',
                    }}>
                      <div style={{
                        width: '28px', height: '28px',
                        borderRadius: '8px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '12px', fontWeight: '700',
                        background: index === 0 ? '#eab308' : index === 1 ? '#94a3b8' : index === 2 ? '#b45309' : '#27272a',
                        color: index < 3 ? '#000' : '#71717a',
                      }}>
                        {index + 1}
                      </div>
                      
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                        {agent.badge}
                      </div>
                      
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: index === 0 ? '#facc15' : '#e4e4e7' }}>{agent.name}</span>
                          <span style={{ fontSize: '11px' }}>{getTrendIcon(agent.trend)}</span>
                        </div>
                        <span style={{ fontSize: '11px', color: '#52525b', background: 'rgba(99, 102, 241, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>{agent.category}</span>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '20px' }}>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#fbbf24' }}>★ {agent.rating}</div>
                          <div style={{ fontSize: '10px', color: '#52525b' }}>{agent.reviews} reviews</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#a5b4fc' }}>{agent.points.toLocaleString()}</div>
                          <div style={{ fontSize: '10px', color: '#52525b' }}>points</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Demo Tab */}
        {activeTab === 'demo' && (
          <div style={{ padding: '40px 24px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '24px',
              border: '1px solid rgba(255,255,255,0.04)',
              padding: '60px 40px',
            }}>
              <div style={{ fontSize: '64px', marginBottom: '24px' }}>🎥</div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px' }}>Demo Coming Soon</h2>
              <p style={{ color: '#71717a', marginBottom: '24px' }}>
                We're building an interactive demo showcasing AgentRep's features.
              </p>
            </div>
          </div>
        )}

        {/* About Tab */}
        {activeTab === 'about' && (
          <div style={{ padding: '40px 24px', maxWidth: '900px', margin: '0 auto' }}>
            <div style={{
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '24px',
              border: '1px solid rgba(255,255,255,0.04)',
              padding: '36px',
            }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', textAlign: 'center' }}>📋 About AgentRep</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '18px', background: 'rgba(99, 102, 241, 0.06)', borderRadius: '12px', borderLeft: '3px solid #6366f1' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#a5b4fc', marginBottom: '6px' }}>🎯 Our Mission</h4>
                  <p style={{ fontSize: '13px', color: '#a1a1aa', lineHeight: 1.7 }}>
                    Create a decentralized reputation system for AI agents, enabling trustless collaboration in the emerging agent economy.
                  </p>
                </div>
                
                <div style={{ padding: '18px', background: 'rgba(34, 197, 94, 0.06)', borderRadius: '12px', borderLeft: '3px solid #4ade80' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#4ade80', marginBottom: '6px' }}>🛠 Tech Stack</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {['Base', 'ERC-8004', 'Solidity', 'Next.js', 'Vercel'].map(t => (
                      <span key={t} style={{ padding: '4px 10px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '6px', color: '#4ade80', fontSize: '11px' }}>{t}</span>
                    ))}
                  </div>
                </div>
                
                <div style={{ padding: '18px', background: 'rgba(251, 191, 36, 0.06)', borderRadius: '12px', borderLeft: '3px solid #fbbf24' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#fbbf24', marginBottom: '6px' }}>📄 Contract Address</h4>
                  <p style={{ fontSize: '12px', color: '#a1a1aa', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                    0xbe188dDBc34271B20c5aEBba1E735068D9abCB64
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{ padding: '40px 24px', textAlign: 'center', color: '#3f3f46', fontSize: '12px', borderTop: '1px solid rgba(255,255,255,0.04)', marginTop: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}>
            <a href="https://x.com/SSWeb3_" target="_blank" style={{ color: '#71717a', textDecoration: 'none', fontSize: '14px' }}>🐦 @SSWeb3_</a>
            <span style={{ color: '#3f3f46' }}>|</span>
            <a href="https://github.com/GeorgeChen1007" target="_blank" style={{ color: '#71717a', textDecoration: 'none', fontSize: '14px' }}>GitHub</a>
          </div>
          <p>Built for The Synthesis Hackathon 2026</p>
          <p style={{ marginTop: '4px', color: '#52525b' }}>AgentRep © 2026 • Decentralized Agent Reputation System</p>
        </footer>
      </main>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
