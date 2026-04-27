import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User as UserIcon, Sparkles } from 'lucide-react';
import { useChatMutation } from '../store/apiSlice';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import '../styles/AIChat.css';

const AIChat = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your NutriAI assistant. How can I help you today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [sendMessage, { isLoading }] = useChatMutation();
  const { user } = useSelector((state: RootState) => state.auth);

  const quickPrompts = [
    "Suggest a healthy dinner",
    "Analyze my daily log",
    "Is Biryani healthy?",
    "How to increase protein?"
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    
    const userMsg = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      const response = await sendMessage({ message: text, context: { user } }).unwrap();
      const aiMsg = { id: Date.now() + 1, text: response.response, sender: 'ai' };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="chat-container glass-card">
      <div className="chat-header">
        <Bot size={24} className="ai-icon" />
        <div>
          <h4>NutriAI Assistant</h4>
          <span className="status">Online</span>
        </div>
      </div>

      <div className="messages-area">
        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`message-bubble ${msg.sender}`}
          >
            <div className="bubble-content">
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="message-bubble ai">
            <div className="bubble-content typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-footer">
        <div className="quick-prompts">
          {quickPrompts.map(prompt => (
            <button key={prompt} onClick={() => handleSend(prompt)} className="prompt-chip">
              <Sparkles size={12} />
              {prompt}
            </button>
          ))}
        </div>
        <div className="input-row">
          <input 
            type="text" 
            placeholder="Ask me anything..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="send-btn" onClick={() => handleSend()}>
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
