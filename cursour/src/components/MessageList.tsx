import React from 'react';
import { motion } from 'framer-motion';
import { Code, Image, Video, Mic, FileText, Clock } from 'lucide-react';
import { Message } from '../features/chat/chatSlice';

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
  typingUsers: string[];
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentUserId, typingUsers }) => {
  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'code':
        return <Code className="w-4 h-4" />;
      case 'image':
        return <Image className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'voice':
        return <Mic className="w-4 h-4" />;
      case 'file':
        return <FileText className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-4">
      {messages.map((message, index) => {
        const isOwn = message.senderId === currentUserId;
        const isCode = message.type === 'code';
        
        return (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md ${isOwn ? 'order-2' : 'order-1'}`}>
              {/* Message Bubble */}
              <div
                className={`px-4 py-3 rounded-2xl ${
                  isOwn
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-white/10 text-white border border-white/20'
                } ${isCode ? 'code-font' : ''}`}
              >
                {/* Message Type Icon */}
                {message.type !== 'text' && (
                  <div className="flex items-center space-x-2 mb-2">
                    {getMessageIcon(message.type)}
                    <span className="text-xs opacity-75">
                      {message.type === 'code' ? message.codeLanguage?.toUpperCase() : message.type.toUpperCase()}
                    </span>
                  </div>
                )}

                {/* Message Content */}
                {isCode ? (
                  <div className="bg-black/20 rounded-lg p-3 mt-2">
                    <pre className="text-sm whitespace-pre-wrap overflow-x-auto">
                      <code>{message.content}</code>
                    </pre>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed">{message.content}</p>
                )}
              </div>

              {/* Timestamp and Status */}
              <div className={`flex items-center space-x-1 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-400">{formatTime(message.timestamp)}</span>
                {isOwn && (
                  <div className="flex items-center space-x-1">
                    {message.isRead ? (
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    ) : (
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Typing Indicator */}
      {typingUsers.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-start"
        >
          <div className="bg-white/10 text-white border border-white/20 px-4 py-3 rounded-2xl">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
              <span className="text-sm text-gray-300">
                {typingUsers.length === 1 ? 'Someone is typing...' : `${typingUsers.length} people are typing...`}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MessageList;
