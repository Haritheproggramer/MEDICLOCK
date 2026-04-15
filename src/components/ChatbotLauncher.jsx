import { useNavigate } from 'react-router-dom';

const ChatbotLauncher = ({ isDesktop }) => {
  const navigate = useNavigate();

  return (
    <button
      className={`chatbot-launcher ${isDesktop ? 'desktop' : 'mobile'}`}
      type="button"
      onClick={() => navigate('/chatbot')}
      aria-label="Open chatbot"
      title="Open chatbot"
      id="chatbot-launcher"
    >
      <span className="chatbot-launcher-icon">🤖</span>
    </button>
  );
};

export default ChatbotLauncher;
