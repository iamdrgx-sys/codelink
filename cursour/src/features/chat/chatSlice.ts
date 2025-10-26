import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Message {
  id: string;
  senderId: string;
  content: string;
  type: 'text' | 'code' | 'image' | 'video' | 'voice' | 'file';
  timestamp: string;
  codeLanguage?: string;
  mediaUrl?: string;
  isRead: boolean;
  replyTo?: string;
}

export interface Chat {
  id: string;
  participants: string[];
  lastMessage?: Message;
  isGroup: boolean;
  groupName?: string;
  createdAt: string;
}

interface ChatState {
  chats: Chat[];
  activeChat: string | null;
  messages: { [chatId: string]: Message[] };
  typingUsers: { [chatId: string]: string[] };
  isLoading: boolean;
}

const initialState: ChatState = {
  chats: [],
  activeChat: null,
  messages: {},
  typingUsers: {},
  isLoading: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setChats: (state, action: PayloadAction<Chat[]>) => {
      state.chats = action.payload;
    },
    setActiveChat: (state, action: PayloadAction<string>) => {
      state.activeChat = action.payload;
    },
    addMessage: (state, action: PayloadAction<{ chatId: string; message: Message }>) => {
      const { chatId, message } = action.payload;
      if (!state.messages[chatId]) {
        state.messages[chatId] = [];
      }
      state.messages[chatId].push(message);
    },
    setMessages: (state, action: PayloadAction<{ chatId: string; messages: Message[] }>) => {
      const { chatId, messages } = action.payload;
      state.messages[chatId] = messages;
    },
    setTypingUsers: (state, action: PayloadAction<{ chatId: string; users: string[] }>) => {
      const { chatId, users } = action.payload;
      state.typingUsers[chatId] = users;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    markMessageAsRead: (state, action: PayloadAction<{ chatId: string; messageId: string }>) => {
      const { chatId, messageId } = action.payload;
      if (state.messages[chatId]) {
        const message = state.messages[chatId].find(m => m.id === messageId);
        if (message) {
          message.isRead = true;
        }
      }
    },
  },
});

export const {
  setChats,
  setActiveChat,
  addMessage,
  setMessages,
  setTypingUsers,
  setLoading,
  markMessageAsRead,
} = chatSlice.actions;
export default chatSlice.reducer;
