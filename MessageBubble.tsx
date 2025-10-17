import React from 'react';
import { ChatMessage } from '../types';
import { GamifyEdIcon, ThumbsUpIcon, ThumbsDownIcon } from './Icons';

interface MessageBubbleProps {
  message: ChatMessage;
  onFeedback?: (messageId: string, feedback: 'good' | 'bad') => void;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onFeedback }) => {
  const isUser = message.sender === 'user';

  if (message.isTyping) {
    return (
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-600 to-sky-500 p-2 rounded-full">
          <GamifyEdIcon />
        </div>
        <div className="bg-slate-700 rounded-2xl p-3 flex items-center space-x-1 h-[40px]">
          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-0"></span>
          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></span>
          <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-300"></span>
        </div>
      </div>
    );
  }
  
  return (
    <div className={`flex items-start space-x-3 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-600 to-sky-500 p-2 rounded-full">
          <GamifyEdIcon />
        </div>
      )}
      <div className="group flex flex-col items-start">
        <div
          className={`max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl ${
            isUser
              ? 'bg-sky-600 text-white rounded-br-none'
              : 'bg-slate-700 text-slate-200 rounded-bl-none'
          }`}
        >
          <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
        </div>
        {!isUser && onFeedback && message.text && (
          <div className="mt-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() => onFeedback(message.id, 'good')}
              disabled={!!message.feedback}
              className={`p-1 rounded-full ${message.feedback === 'good' ? 'text-green-400' : 'text-slate-500 hover:text-slate-300'} disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:opacity-70`}
              aria-label="Good response"
            >
              <ThumbsUpIcon filled={message.feedback === 'good'} />
            </button>
            <button
              onClick={() => onFeedback(message.id, 'bad')}
              disabled={!!message.feedback}
              className={`p-1 rounded-full ${message.feedback === 'bad' ? 'text-red-400' : 'text-slate-500 hover:text-slate-300'} disabled:cursor-not-allowed disabled:hover:text-slate-500 disabled:opacity-70`}
              aria-label="Bad response"
            >
              <ThumbsDownIcon filled={message.feedback === 'bad'} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;