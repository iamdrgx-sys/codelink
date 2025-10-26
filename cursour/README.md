# CodeShare - Developer Chat App

A beautiful WhatsApp-like chat application designed specifically for developers to share code, collaborate, and communicate.

## Features

### ✨ Core Features
- **Real-time Chat**: Instant messaging with beautiful typography
- **Code Sharing**: Built-in code editor with syntax highlighting
- **Media Sharing**: Send photos, videos, and voice messages
- **Voice & Video Calls**: Make crystal clear calls with friends
- **Simple Authentication**: Just name and profile picture required
- **Auto-generated IDs**: Unique user IDs for easy connection

### 🎨 Beautiful Design
- **Modern UI**: Glassmorphism effects and smooth animations
- **Beautiful Fonts**: Inter and JetBrains Mono for optimal readability
- **Responsive Design**: Works perfectly on desktop and mobile
- **Dark Theme**: Eye-friendly dark theme with gradient backgrounds
- **Smooth Animations**: Framer Motion powered animations

### 🚀 Technical Features
- **Real-time Updates**: Socket.io for instant messaging
- **Code Editor**: Monaco Editor (VS Code editor) integration
- **File Upload**: Drag & drop file sharing
- **Emoji Support**: Comprehensive emoji picker
- **State Management**: Redux Toolkit for efficient state handling

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd codeshare-chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Sign Up
1. Enter your name
2. Upload a profile picture (optional)
3. Get your unique ID (e.g., DEV7K2M)
4. Share your ID with friends to connect

### Chat Features
- **Send Messages**: Type and press Enter to send
- **Share Code**: Click the code button to open the editor
- **Upload Files**: Drag & drop or click the attachment button
- **Voice Messages**: Hold the microphone button to record
- **Emojis**: Click the smiley face to add emojis

### Code Sharing
- **Syntax Highlighting**: Support for multiple programming languages
- **Live Editing**: Real-time code collaboration
- **Copy & Run**: Easy code copying and execution
- **Language Support**: JavaScript, Python, Java, C++, HTML, CSS, and more

## Project Structure

```
src/
├── components/          # React components
│   ├── LandingPage.tsx
│   ├── AuthPage.tsx
│   ├── ChatApp.tsx
│   ├── ChatSidebar.tsx
│   ├── MessageList.tsx
│   ├── MessageInput.tsx
│   ├── CodeEditor.tsx
│   ├── EmojiPicker.tsx
│   ├── FileUpload.tsx
│   └── ProfilePage.tsx
├── features/           # Redux slices
│   ├── auth/
│   ├── chat/
│   └── ui/
├── store/             # Redux store configuration
└── App.tsx            # Main app component
```

## Technologies Used

### Frontend
- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Monaco Editor** for code editing
- **React Dropzone** for file uploads
- **Lucide React** for icons

### Backend (Future Implementation)
- **Node.js** with Express.js
- **Socket.io** for real-time communication
- **MongoDB** for data storage
- **JWT** for authentication
- **WebRTC** for voice/video calls

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you have any questions or need help, please open an issue on GitHub.

---

**Built with ❤️ for the developer community**
