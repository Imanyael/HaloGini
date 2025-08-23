# Voice AI Agent Platform

A comprehensive React Native mobile application for voice AI interactions with real-time monitoring, projector support, and multi-modal agent capabilities. Built with Expo, TypeScript, and modern mobile UX patterns.

> 🚀 This is a production-ready mobile app with voice AI integration, real-time state management, and cross-platform compatibility (iOS, Android, Web).

---

## Features

### 🎤 Voice AI Integration
- **VAPI Integration**: Real-time voice conversations with AI agents
- **Multi-Model Support**: GPT-5 primary, Claude 4 Sonnet fallback
- **Live Transcription**: Real-time speech-to-text with visual feedback
- **Voice Controls**: Push-to-talk, continuous listening, barge-in support

### 📱 Mobile-First Design
- **Cross-Platform**: iOS, Android, and Web support
- **Responsive UI**: Optimized for mobile and tablet experiences
- **Offline Capability**: Graceful degradation when network is unavailable
- **Accessibility**: Full keyboard navigation and screen reader support

### 🎯 Projector & Presentation Mode
- **Dual-Projector Support**: Split captions and results across two displays
- **Single-Screen Fallback**: Unified view for single projector setups
- **High-Contrast Mode**: Optimized for projection visibility
- **Real-Time Updates**: Live captions and result cards

### 🛠 Agent Orchestration
- **Tool Integration**: Browser automation, payments, email composition
- **Error Recovery**: Automatic retry and self-healing capabilities
- **Real-Time Monitoring**: Live logs and tool call timeline
- **Operator Console**: Debug interface for monitoring and control

---

## Setup

### 1) Prerequisites
- Node.js 18+ or Bun
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (Mac) or Android Studio (for mobile testing)
- Modern web browser (for web testing)

### 2) Installation
```bash
git clone <this-repo>
cd voice-ai-agent
bun install  # or npm install
```

### 3) Environment Configuration
Create environment variables for your services:
```bash
# Convex (Backend)
EXPO_PUBLIC_CONVEX_URL=your_convex_deployment_url

# VAPI (Voice AI)
VAPI_API_KEY=your_vapi_api_key
VAPI_ASSISTANT_ID=your_assistant_id

# Optional: External integrations
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
```

### 4) Start Development
```bash
# Start the Expo development server
bun start

# Or start with specific platform
bun run start-web      # Web only
bun run start          # All platforms with tunnel
```

---

## App Structure

### 📁 Core Routes
- **`/` (Voice Lobby)**: Main entry point with mic permissions and device selection
- **`/session/[id]`**: Active conversation interface with live captions
- **`/projector`**: Full-screen presentation mode for projectors
- **`/ops`**: Operator console for monitoring and debugging
- **`/payment/[id]`**: Payment processing and confirmation
- **`/email/preview`**: Email composition and preview

### 🧩 Key Components
- **`VoiceHUD`**: Voice controls with visual feedback
- **`ProjectorScene`**: Dual/single projector display management
- **`TurnList`**: Conversation history with AI model indicators
- **`ToolActivityFeed`**: Real-time tool execution monitoring
- **`LatencyChip`**: Network performance indicator
- **`ConsentBar`**: Privacy and permissions management

### 🔧 State Management
- **React Query**: Server state and caching
- **Convex**: Real-time backend with live updates
- **AsyncStorage**: Persistent local settings
- **Context Providers**: Shared app state management

---

## Development

### 🏗 Tech Stack
- **Frontend**: React Native + Expo 53
- **Language**: TypeScript with strict type checking
- **Backend**: Convex (real-time database)
- **State**: React Query + Context Hooks
- **Styling**: React Native StyleSheet
- **Icons**: Lucide React Native
- **Voice**: VAPI integration
- **Animations**: React Native Animated API

### 🧪 Testing & Debugging
```bash
# Run type checking
npx tsc --noEmit

# Run linting
bun run lint

# Test on different platforms
bun start --web          # Web browser
bun start --ios          # iOS Simulator
bun start --android      # Android Emulator
```

### 📦 Building for Production
```bash
# Web build
expx export --platform web

# Mobile builds require EAS
eas build --platform ios
eas build --platform android
```

---

## Configuration

### 🎛 Voice Settings
- **Primary Model**: GPT-5 for main conversations
- **Fallback Model**: Claude 4 Sonnet for safety checks
- **Latency Monitoring**: Real-time network performance
- **Device Selection**: Microphone and speaker configuration

### 🖥 Projector Setup
- **Dual Mode**: Separate captions and results displays
- **Single Mode**: Combined view for single projector
- **High Contrast**: Optimized colors for projection
- **Keyboard Controls**: Space (push-to-talk), G+B (browser panel)

### 🔐 Privacy & Security
- **Minimal PII Storage**: Tokenized data where possible
- **Consent Management**: Recording and analytics permissions
- **Audit Logging**: Complete tool execution history
- **Secure Storage**: Encrypted local preferences

---

## Architecture

### 🏛 System Design
- **Mobile-First**: React Native with web compatibility
- **Real-Time**: Convex backend with live synchronization
- **Modular**: Component-based architecture with clear separation
- **Scalable**: Designed for production deployment

### 🔄 Data Flow
1. **Voice Input** → VAPI processes speech-to-text
2. **AI Processing** → GPT-5/Claude generates responses
3. **Tool Execution** → Browser automation, payments, emails
4. **Real-Time Updates** → Convex syncs state across devices
5. **Visual Output** → Mobile UI and projector displays

### 🌐 Cross-Platform Support
- **iOS**: Native performance with Expo Go
- **Android**: Full feature parity
- **Web**: React Native Web compatibility
- **Projectors**: Dedicated presentation interface

---

## Project Structure

```
app/
  (tabs)/           # Tab navigation routes
    index.tsx       # Voice lobby (main screen)
    sessions.tsx    # Session management
    emails.tsx      # Email interface
    payments.tsx    # Payment history
    settings.tsx    # App configuration
  session/[id].tsx  # Active conversation
  projector.tsx     # Presentation mode
  ops.tsx          # Operator console
  _layout.tsx      # Root navigation

components/
  VoiceHUD.tsx     # Voice controls
  ProjectorScene.tsx # Projector display
  TurnList.tsx     # Conversation history
  ToolActivityFeed.tsx # Tool monitoring
  ConsentBar.tsx   # Privacy controls

convex/
  schema.ts        # Database schema
  users.ts         # User management
  callStates.ts    # Voice state tracking

providers/
  AgentProvider.tsx # Global state management
```

---

## Troubleshooting

### 🐛 Common Issues

**Metro bundler errors:**
- Clear cache: `npx expo start --clear`
- Reset node_modules: `rm -rf node_modules && bun install`

**Voice permissions:**
- Web: Browser must allow microphone access
- Mobile: Check device settings for app permissions

**Convex connection:**
- Verify `EXPO_PUBLIC_CONVEX_URL` is set correctly
- Check Convex dashboard for deployment status

**TypeScript errors:**
- Run `npx tsc --noEmit` to check types
- Ensure all imports are correctly typed

**Web compatibility:**
- Some React Native APIs don't work on web
- Check Platform.OS conditions for web-specific code

---

## API Integration

### 🔌 Convex Functions

**Store Call State:**
```typescript
storeCallState({
  state: "speaking" | "listening",
  call_id: string,
  timestamp: string,
  source: string,
  request_id: string
})
```

**Get Call States:**
```typescript
getCallStates({ call_id: string })
```

**User Management:**
```typescript
addUser({ name: string, email: string, createdAt: number })
getUsers()
```

### 🎤 VAPI Integration
- Real-time voice processing
- Speech-to-text transcription
- AI response generation
- State change notifications

---

## Contributing

### 🤝 Development Guidelines
- Follow TypeScript strict mode
- Use React Native best practices
- Maintain cross-platform compatibility
- Write comprehensive console logs for debugging
- Add testId props for UI testing
- Handle errors gracefully with user-friendly messages

### 📋 Code Style
- Use explicit type annotations
- Prefer functional components with hooks
- Use React.memo(), useMemo(), useCallback() for optimization
- Follow established project structure
- Use StyleSheet for all styling

---

## License

MIT - Feel free to use this project as a foundation for your voice AI applications.