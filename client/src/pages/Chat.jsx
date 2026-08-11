import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Chat() {
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [usage, setUsage] = useState(null);
  const [limitError, setLimitError] = useState('');
  const bottomRef = useRef(null);

  const loadConversations = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setConversations(data.conversations || []);
    } catch (err) {
      // silent fail, list just stays empty
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const openConversation = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/chat/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setConversationId(data.conversation._id);
      setMessages(data.conversation.messages);
    } catch (err) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const startNewChat = () => {
    setConversationId(null);
    setMessages([]);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setLoading(true);
    setLimitError('');

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ message: userMessage, conversationId })
      });
      const data = await res.json();

      if (res.status === 429) {
        setLimitError(data.message);
        setUsage({ used: data.used, limit: data.limit });
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      if (!res.ok) throw new Error(data.message || 'Failed to get response');

      const isNewConversation = !conversationId;
      setConversationId(data.conversationId);
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      if (data.usage) setUsage(data.usage);

      if (isNewConversation) loadConversations();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Error: ${err.message}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-layout">
      <aside className="chat-history">
        <button className="chat-new-btn" onClick={startNewChat}>+ New Chat</button>
        <div className="chat-history-list">
          {conversations.length === 0 && (
            <div className="chat-history-empty">No conversations yet</div>
          )}
          {conversations.map((conv) => (
            <button
              key={conv._id}
              className={
                conv._id === conversationId
                  ? 'chat-history-item chat-history-item-active'
                  : 'chat-history-item'
              }
              onClick={() => openConversation(conv._id)}
            >
              {conv.title}
            </button>
          ))}
        </div>
      </aside>

      <div className="chat-page">
        <div className="chat-header">
          <h2>AI Chat</h2>
          <p className="chat-subtitle">Ask coding questions, get explanations, debug together</p>
          {usage && (
            <div className="tool-usage">{usage.used} / {usage.limit} daily requests used</div>
          )}
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="chat-empty">Start a conversation with DevAI</div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble chat-bubble-${msg.role}`}>
              <div className="chat-bubble-label">
                {msg.role === 'user' ? 'You' : 'DevAI'}
              </div>
              <div className="chat-bubble-content">{msg.content}</div>
            </div>
          ))}
          {loading && (
            <div className="chat-bubble chat-bubble-assistant">
              <div className="chat-bubble-label">DevAI</div>
              <div className="chat-bubble-content chat-typing">Thinking…</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {limitError && <div className="tool-error">{limitError}</div>}

        <form className="chat-input-row" onSubmit={sendMessage}>
          <input
            className="chat-input"
            placeholder="Ask DevAI…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button className="chat-send" type="submit" disabled={loading}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}