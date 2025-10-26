import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { Send, Smile, Paperclip, Code, Mic, MicOff } from 'lucide-react';
import { setShowCodeEditor, setShowEmojiPicker, setShowFileUpload } from '../features/ui/uiSlice';

interface MessageInputProps {
  onSendMessage: (content: string, type?: 'text' | 'code' | 'image' | 'video' | 'voice' | 'file', codeLanguage?: string) => void;
  onStartRecording: () => void;
  onStopRecording: () => void;
  isRecording: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({
  onSendMessage,
  onStartRecording,
  onStopRecording,
  isRecording,
}) => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  };

  const handleVoiceToggle = () => {
    if (isRecording) {
      onStopRecording();
    } else {
      onStartRecording();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end space-x-3">
      {/* Input Area */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleTextareaChange}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none max-h-32"
          rows={1}
        />
        
        {/* Action Buttons */}
        <div className="absolute right-3 bottom-3 flex items-center space-x-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch(setShowEmojiPicker(true))}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Smile className="w-5 h-5 text-gray-400 hover:text-white" />
          </motion.button>
          
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => dispatch(setShowFileUpload(true))}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Paperclip className="w-5 h-5 text-gray-400 hover:text-white" />
          </motion.button>
        </div>
      </div>

      {/* Code Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => dispatch(setShowCodeEditor(true))}
        className="p-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
      >
        <Code className="w-5 h-5" />
      </motion.button>

      {/* Voice Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleVoiceToggle}
        className={`p-3 rounded-xl transition-all duration-300 ${
          isRecording
            ? 'bg-gradient-to-r from-red-500 to-pink-600 animate-pulse'
            : 'bg-gradient-to-r from-orange-500 to-red-600 hover:shadow-lg'
        }`}
      >
        {isRecording ? (
          <MicOff className="w-5 h-5 text-white" />
        ) : (
          <Mic className="w-5 h-5 text-white" />
        )}
      </motion.button>

      {/* Send Button */}
      <motion.button
        type="submit"
        disabled={!message.trim()}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`p-3 rounded-xl transition-all duration-300 ${
          message.trim()
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg'
            : 'bg-gray-600 cursor-not-allowed'
        }`}
      >
        <Send className="w-5 h-5 text-white" />
      </motion.button>
    </form>
  );
};

export default MessageInput;
