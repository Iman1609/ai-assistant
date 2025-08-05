import { useState } from 'react';
import { getAICaption } from '../services/aiService';
import { motion } from 'framer-motion';

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSend = async () => {
    if (!input.trim()) {
      setError('Please enter a message!');
      return;
    }

    setMessages([...messages, { text: input, sender: 'user' }]);
    setInput('');
    setIsLoading(true);
    setError('');

    try {
      const response = await getAICaption(input);
      setMessages((prev) => [...prev, { text: response, sender: 'bot' }]);
    } catch (error) {
      console.error('Chatbot Error:', error.message);
      setError('Failed to get response. Please try again!');
    }

    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="chatbot-container"
    >
      <h2 className="sparkly-title">Sparkly Chatbot</h2>
      {error && <p className="error-message">{error}</p>}
      <div className="chatbot-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chatbot-message ${msg.sender === 'user' ? 'user' : 'bot'}`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chatbot-input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something sparkly..."
          className="chatbot-input"
          disabled={isLoading}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="sparkly-button"
          disabled={isLoading}
        >
          {isLoading ? 'Thinking...' : 'Send'}
        </button>
      </div>
    </motion.div>
  );
}

export default Chatbot;