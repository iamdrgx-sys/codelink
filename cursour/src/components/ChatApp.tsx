import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  MessageCircle, 
  Phone, 
  Video, 
  Code, 
  Image, 
  Mic, 
  Send, 
  Smile, 
  Paperclip,
  Settings,
  LogOut,
  Users,
  Search,
  MoreVertical
} from 'lucide-react';
import { RootState } from '../store/store';
import { setActiveChat, addMessage, setTypingUsers } from '../features/chat/chatSlice';
import { logout } from '../features/auth/authSlice';
import { setShowCodeEditor, setShowEmojiPicker, setShowFileUpload } from '../features/ui/uiSlice';
import ChatSidebar from './ChatSidebar';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import CodeEditor from './CodeEditor';
import EmojiPicker from './EmojiPicker';
import FileUpload from './FileUpload';

const ChatApp: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { activeChat, messages, typingUsers } = useSelector((state: RootState) => state.chat);
  const { showCodeEditor, showEmojiPicker, showFileUpload } = useSelector((state: RootState) => state.ui);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (content: string, type: 'text' | 'code' | 'image' | 'video' | 'voice' | 'file' = 'text', codeLanguage?: string) => {
    if (!activeChat || !content.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      senderId: user?.id || '',
      content,
      type,
      timestamp: new Date().toISOString(),
      codeLanguage,
      isRead: false,
    };

    dispatch(addMessage({ chatId: activeChat, message: newMessage }));
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('user');
    navigate('/auth');
  };

  const handleCall = (type: 'voice' | 'video') => {
    // Implement call functionality
    console.log(`Starting ${type} call`);
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-80 glass-effect border-r border-white/10"
          >
            <ChatSidebar 
              onChatSelect={(chatId) => dispatch(setActiveChat(chatId))}
              onClose={() => setSidebarOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="glass-effect border-b border-white/10 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <MessageCircle className="w-6 h-6 text-white" />
              </button>
            )}
            
            {activeChat ? (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-semibold">Chat Room</h2>
                  <p className="text-gray-400 text-sm">Online</p>
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-white font-semibold">Select a chat to start messaging</h2>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {activeChat && (
              <>
                <button
                  onClick={() => handleCall('voice')}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Phone className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={() => handleCall('video')}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Video className="w-5 h-5 text-white" />
                </button>
              </>
            )}
            
            <div className="relative">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-hidden">
          {activeChat ? (
            <div className="h-full flex flex-col">
              <MessageList 
                messages={messages[activeChat] || []}
                currentUserId={user.id}
                typingUsers={typingUsers[activeChat] || []}
              />
              <div ref={messagesEndRef} />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Welcome to CodeShare</h3>
                <p className="text-gray-400">Select a chat from the sidebar to start messaging</p>
              </motion.div>
            </div>
          )}
        </div>

        {/* Message Input */}
        {activeChat && (
          <div className="glass-effect border-t border-white/10 p-4">
            <MessageInput 
              onSendMessage={handleSendMessage}
              onStartRecording={() => setIsRecording(true)}
              onStopRecording={() => setIsRecording(false)}
              isRecording={isRecording}
            />
          </div>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showCodeEditor && (
          <CodeEditor 
            onClose={() => dispatch(setShowCodeEditor(false))}
            onSendCode={(code, language) => {
              handleSendMessage(code, 'code', language);
              dispatch(setShowCodeEditor(false));
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showEmojiPicker && (
          <EmojiPicker 
            onClose={() => dispatch(setShowEmojiPicker(false))}
            onSelectEmoji={(emoji) => {
              handleSendMessage(emoji);
              dispatch(setShowEmojiPicker(false));
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFileUpload && (
          <FileUpload 
            onClose={() => dispatch(setShowFileUpload(false))}
            onUploadFile={(file, type) => {
              handleSendMessage(file.name, type);
              dispatch(setShowFileUpload(false));
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatApp;
