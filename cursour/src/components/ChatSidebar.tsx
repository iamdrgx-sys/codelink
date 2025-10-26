import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { Search, Plus, Users, X } from 'lucide-react';
import { RootState } from '../store/store';

interface ChatSidebarProps {
  onChatSelect: (chatId: string) => void;
  onClose: () => void;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({ onChatSelect, onClose }) => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { chats, activeChat } = useSelector((state: RootState) => state.chat);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock chats data
  const mockChats = [
    {
      id: '1',
      participants: ['DEV123', 'DEV456'],
      lastMessage: {
        id: '1',
        senderId: 'DEV456',
        content: 'Hey! Check out this awesome React component!',
        type: 'text' as const,
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        isRead: false,
      },
      isGroup: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      participants: ['DEV123', 'DEV789'],
      lastMessage: {
        id: '2',
        senderId: 'DEV123',
        content: 'const hello = "world";',
        type: 'code' as const,
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        isRead: true,
        codeLanguage: 'javascript',
      },
      isGroup: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      participants: ['DEV123', 'DEV456', 'DEV789'],
      lastMessage: {
        id: '3',
        senderId: 'DEV456',
        content: 'Team meeting at 3 PM',
        type: 'text' as const,
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        isRead: true,
      },
      isGroup: true,
      groupName: 'Dev Team',
      createdAt: new Date().toISOString(),
    },
  ];

  const filteredChats = mockChats.filter(chat =>
    chat.isGroup 
      ? chat.groupName?.toLowerCase().includes(searchQuery.toLowerCase())
      : chat.participants.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-white font-semibold">Chats</h2>
              <p className="text-gray-400 text-sm">Your ID: {user?.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors lg:hidden"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          />
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all duration-300"
        >
          <Plus className="w-5 h-5" />
          <span>New Chat</span>
        </motion.button>
      </div>

      {/* Chats List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="p-2">
          {filteredChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onChatSelect(chat.id)}
              className={`p-3 rounded-lg cursor-pointer transition-all duration-300 mb-2 ${
                activeChat === chat.id
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 border border-blue-500/30'
                  : 'hover:bg-white/10'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-semibold truncate">
                      {chat.isGroup ? chat.groupName : `Chat ${chat.id}`}
                    </h3>
                    <span className="text-gray-400 text-xs">
                      {new Date(chat.lastMessage.timestamp).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm truncate">
                    {chat.lastMessage.type === 'code' ? (
                      <span className="code-font">💻 Code snippet</span>
                    ) : (
                      chat.lastMessage.content
                    )}
                  </p>
                </div>
                {!chat.lastMessage.isRead && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            {user?.profilePicture ? (
              <img src={user.profilePicture} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <Users className="w-5 h-5 text-white" />
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold">{user?.name}</h3>
            <p className="text-gray-400 text-sm">ID: {user?.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
