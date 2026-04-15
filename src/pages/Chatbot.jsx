import { useMemo, useState } from 'react';

const quickPrompts = [
  'What is a safe way to take ibuprofen?',
  'Help me understand dosage timing',
  'How can I improve reminder consistency?',
];

const buildReply = (message) => {
  const text = message.toLowerCase();

  if (text.includes('dosage') || text.includes('dose')) {
    return 'Dosage should always follow your prescription label. If unsure, avoid doubling a missed dose and confirm with your doctor or pharmacist.';
  }

  if (text.includes('reminder') || text.includes('alarm')) {
    return 'For better adherence, set reminders at fixed daily times, keep medicine near a routine activity, and track taken/missed doses in History.';
  }

  if (text.includes('ibuprofen')) {
    return 'Ibuprofen is usually taken with food and water to reduce stomach irritation. Follow your doctor guidance, especially if you have kidney, ulcer, or BP concerns.';
  }

  if (text.includes('paracetamol')) {
    return 'Paracetamol can help fever and pain, but do not exceed total daily limits from all products. Check labels to avoid duplicate acetaminophen intake.';
  }

  return 'I can help with medicine basics, dosage understanding, and reminder tips. Share medicine name or your question in one sentence.';
};

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 'init',
      role: 'bot',
      text: 'Hello. I am your MEDICLOCK assistant. Ask me about medicines, dosage, or reminders.',
    },
  ]);
  const [input, setInput] = useState('');

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const sendMessage = (text) => {
    const content = text.trim();
    if (!content) return;

    const userMsg = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: content,
    };

    const botMsg = {
      id: `${Date.now()}-bot`,
      role: 'bot',
      text: buildReply(content),
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div id="chatbot-page">
      <div className="page-header">
        <h1>🤖 <span className="text-primary">Chatbot</span></h1>
        <p className="subtitle">Quick answers for medicine basics and reminder habits</p>
      </div>

      <div className="chat-shell">
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`chat-bubble ${msg.role}`}>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="chat-quick-prompts">
          {quickPrompts.map(prompt => (
            <button
              key={prompt}
              className="chat-prompt"
              type="button"
              onClick={() => sendMessage(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          className="chat-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >
          <input
            type="text"
            placeholder="Ask your medicine question..."
            value={input}
            onChange={e => setInput(e.target.value)}
            id="chatbot-input"
          />
          <button className="btn btn-primary" type="submit" disabled={!canSend}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
