import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  showCodeEditor: boolean;
  showEmojiPicker: boolean;
  showFileUpload: boolean;
  isCalling: boolean;
  callType: 'voice' | 'video' | null;
}

const initialState: UiState = {
  theme: 'dark',
  sidebarOpen: true,
  showCodeEditor: false,
  showEmojiPicker: false,
  showFileUpload: false,
  isCalling: false,
  callType: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setShowCodeEditor: (state, action: PayloadAction<boolean>) => {
      state.showCodeEditor = action.payload;
    },
    setShowEmojiPicker: (state, action: PayloadAction<boolean>) => {
      state.showEmojiPicker = action.payload;
    },
    setShowFileUpload: (state, action: PayloadAction<boolean>) => {
      state.showFileUpload = action.payload;
    },
    setCalling: (state, action: PayloadAction<{ isCalling: boolean; callType?: 'voice' | 'video' }>) => {
      state.isCalling = action.payload.isCalling;
      state.callType = action.payload.callType || null;
    },
  },
});

export const {
  toggleTheme,
  setSidebarOpen,
  setShowCodeEditor,
  setShowEmojiPicker,
  setShowFileUpload,
  setCalling,
} = uiSlice.actions;
export default uiSlice.reducer;
