import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import MessageBubble from './MessageBubble';
import { getBotResponse } from '../services/geminiService';

interface ChatWindowProps {
  onNewBotMessage: (message: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ onNewBotMessage }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', text: 'Hey there! I\'m GamifyEd 2.0. Tell me about your learning goals or give me an update on your progress. Let\'s earn some XP! 🚀', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleFeedback = (messageId: string, feedback: 'good' | 'bad') => {
    const messageToLog = messages.find(msg => msg.id === messageId);
    if (messageToLog) {
      console.log('Feedback submitted:', {
        messageId: messageToLog.id,
        text: messageToLog.text,
        feedback,
      });
    }

    setMessages(prevMessages =>
      prevMessages.map(msg =>
        msg.id === messageId ? { ...msg, feedback } : msg
      )
    );
  };

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponseText = await getBotResponse(input);
      
      onNewBotMessage(botResponseText); // Pass the raw response to App.tsx

      // Clean the response for display
      const cleanedResponse = botResponseText.replace(/\[(STATS_UPDATE|GOAL_NEW|GOAL_COMPLETE)\]\{.*?\}\[\/\1\]/g, '').trim();

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: cleanedResponse,
        sender: 'bot',
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error getting bot response:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I ran into a little trouble. Could you try that again?',
        sender: 'bot',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-800/50 rounded-2xl border border-slate-700/50 shadow-lg">
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} onFeedback={handleFeedback} />
        ))}
        {isLoading && <MessageBubble message={{ id: 'typing', text: '', sender: 'bot', isTyping: true }} />}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-slate-700/50">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Tell me about your progress..."
            className="w-full bg-slate-700 rounded-full py-3 pl-4 pr-12 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || input.trim() === ''}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-sky-600 rounded-full h-9 w-9 flex items-center justify-center text-white hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;