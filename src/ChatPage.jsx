import { useState, useRef, useEffect } from 'react';
import { sendToAI } from './callAI.js';

const QUICK = [
  "Who's available for PRJ001?",
  "Best pilot for PRJ002?",
  "Assign Arjun + D001 to PRJ001",
  "Check all conflicts",
  "Which drones can fly in rain?",
  "Mark Sneha as Available",
  "Neha is sick, urgently reassign PRJ002",
];

export default function ChatPage({ pilots, drones, missions, assignments, conflicts, dispatchAction }) {
  const [apiKey, setApiKey]       = useState('');
  const [connected, setConnected] = useState(false);
  const [showKey, setShowKey]     = useState(false);
  const [messages, setMessages]   = useState([
    { role: 'assistant', content: "Hi! I'm SkyAI 🤖\n\nEnter your Anthropic API key above to get started. I can help you assign pilots and drones, detect conflicts, and handle urgent reassignments." }
  ]);
  const [input, setInput]     = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const connect = () => {
    if (apiKey.trim().startsWith('sk-ant-')) {
      setConnected(true);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Connected! ✅\n\nI now have full visibility into your operations:\n• " +
          pilots.length + " pilots (" + pilots.filter(p => p.status === 'Available').length + " available)\n• " +
          drones.length + " drones (" + drones.filter(d => d.status === 'Available').length + " available)\n• " +
          missions.length + " active missions\n\nWhat would you like to do?"
      }]);
    } else {
      alert('Key must start with sk-ant-  — get it from console.anthropic.com');
    }
  };

  const send = async (text) => {
    const txt = text || input.trim();
    if (!txt || loading || !connected) return;
    setInput('');

    const newMessages = [...messages, { role: 'user', content: txt }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const { displayText, action } = await sendToAI(
        apiKey.trim(), newMessages, pilots, drones, missions, assignments, conflicts
      );
      if (action) dispatchAction(action);
      setMessages(prev => [...prev, { role: 'assistant', content: displayText, hadAction: !!action }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ Error: ${err.message}` }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="chat-layout">
      <div className="page-header">
        <div>
          <div className="page-title">AI Chat</div>
          <div className="page-subtitle">SkyAI · Drone Operations Coordinator</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:12 }}>
          <span style={{ width:8, height:8, borderRadius:'50%', background: connected ? '#34d399' : '#f87171', display:'inline-block' }}></span>
          <span style={{ color:'#64748b' }}>{connected ? 'Connected' : 'Not connected'}</span>
        </div>
      </div>

      {!connected && (
        <div className="api-key-banner">
          <h3>🔑 Connect your Anthropic API Key</h3>
          <p>
            Get your free key from <strong style={{ color:'#fbbf24' }}>console.anthropic.com</strong> → API Keys → Create Key.<br />
            Your key starts with <code style={{ color:'#94a3b8' }}>sk-ant-</code> and stays only in your browser.
          </p>
          <div className="api-key-row">
            <input
              className="api-key-input"
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && connect()}
              placeholder="sk-ant-api03-..."
            />
            <button
              onClick={() => setShowKey(s => !s)}
              style={{ padding:'8px 12px', background:'#1a2d52', border:'1px solid #1a2d52', borderRadius:8, color:'#94a3b8', cursor:'pointer', fontSize:13 }}
            >
              {showKey ? '🙈' : '👁'}
            </button>
            <button className="btn-connect" onClick={connect}>Connect</button>
          </div>
        </div>
      )}

      <div className="messages-area">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>
            <div className={`msg-avatar ${m.role === 'assistant' ? 'ai' : 'user'}`}>
              {m.role === 'assistant' ? '🤖' : 'U'}
            </div>
            <div className={`msg-bubble ${m.role === 'assistant' ? 'ai' : 'user'}`}>
              {m.content.split('\n').map((line, j) => (
                <span key={j}>{line}{j < m.content.split('\n').length - 1 && <br />}</span>
              ))}
              {m.hadAction && (
                <div className="msg-action-tag">✓ Data updated live</div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message assistant">
            <div className="msg-avatar ai">🤖</div>
            <div className="msg-bubble ai">
              <div className="typing-bubble">
                <div className="dot" /><div className="dot" /><div className="dot" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="quick-prompts">
        {QUICK.map((q, i) => (
          <button key={i} className="quick-btn" onClick={() => send(q)} disabled={loading || !connected}>
            {q}
          </button>
        ))}
      </div>

      <div className="chat-input-area">
        <div className="chat-input-row">
          <textarea
            ref={inputRef}
            className="chat-textarea"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={connected ? "Ask about pilots, drones, missions..." : "Connect your API key first..."}
            rows={1}
            disabled={!connected}
          />
          <button className="send-btn" onClick={() => send()} disabled={!input.trim() || loading || !connected}>
            {loading ? '⏳' : '➤'}
          </button>
        </div>
        <div className="input-hint">Enter to send · Shift+Enter for new line</div>
      </div>
    </div>
  );
}
