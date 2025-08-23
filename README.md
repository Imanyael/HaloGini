# Voice AI Agent - React Native App

A comprehensive voice AI assistant application built with React Native and Expo, featuring real-time voice interactions, AI tool orchestration, and multi-modal outputs.

## 🚀 Features

### Core Voice AI Capabilities
- **VAPI Integration**: Real-time voice capture and TTS dialog loops
- **Multi-LLM Support**: GPT-5 primary reasoning with Claude 4 Sonnet fallback
- **Tool Orchestration**: Unified MCP gateway via Dedalus for seamless tool integration
- **Live Transcription**: Real-time speech-to-text with visual feedback

### AI Tool Ecosystem
- **Browser Use + Kernel**: Headless browser automation for web actions
- **Autumn Payments**: Stripe-backed payment processing for in-store and online transactions
- **AgentMail**: Real email integration with Gmail OAuth for post-conversation summaries
- **Interfere**: Self-healing code with runtime patches and retry mechanisms
- **Nozomio**: Code-context augmentation for grounded code generation

### User Experience
- **Projector Mode**: Dual-projector support with live captions and result visualization
- **Operator Console**: Real-time monitoring, logs, and manual intervention capabilities
- **Cross-Platform**: Works on iOS, Android, and Web with React Native Web compatibility
- **Offline Graceful Degradation**: Local-only captions and action queuing during connectivity issues

## 📱 App Structure

### Main Screens
- **Voice Lobby** (`/`): Microphone permissions, device selection, and session initiation
- **Conversation Stage** (`/session/[id]`): Live conversation with captions and tool activity
- **Projector Mode** (`/projector`): High-contrast display for presentations
- **Checkout** (`/checkout`): Autumn-powered payment processing
- **Email Preview** (`/email/preview`): AgentMail composition and sending
- **Operator Console** (`/ops`): Real-time system monitoring and control

### Tab Navigation
- **Dashboard**: Overview and quick actions
- **Sessions**: Voice conversation history
- **Payments**: Transaction history and receipts
- **Emails**: AgentMail thread management
- **Settings**: App configuration and preferences

## 🛠 Tech Stack

### Frontend
- **React Native** with Expo SDK 53
- **TypeScript** for type safety
- **Expo Router** for file-based navigation
- **React Query** for server state management
- **Lucide React Native** for icons
- **Linear Gradient** for visual effects

### Backend Integration
- **Convex** for real-time database and functions
- **Supabase** for auth, storage, and edge functions
- **AsyncStorage** for local persistence

### AI & Voice
- **VAPI** for voice processing
- **OpenAI SDK** for GPT-5 integration
- **Anthropic SDK** for Claude 4 Sonnet
- **NumPy** (via WASM) for audio processing

### Development
- **Cursor + Rork** for enhanced development velocity
- **ESLint** for code quality
- **TypeScript strict mode** for type safety

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and Bun
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd voice-ai-agent

# Install dependencies
bun install

# Start the development server
bun run start

# For web development
bun run web

# For Rork integration
bun run start-rork
```

### Environment Setup
Create a `.env.local` file with the following variables:
```env
EXPO_PUBLIC_CONVEX_URL=your_convex_url
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
VAPI_API_KEY=your_vapi_key
AGENTMAIL_API_KEY=your_agentmail_key
AUTUMN_API_KEY=your_autumn_key
```

## 🏗 Architecture

### Data Flow
1. **Voice Input** → VAPI → Real-time transcription
2. **AI Processing** → GPT-5/Claude → Tool routing via Dedalus
3. **Tool Execution** → Browser Use, Autumn, AgentMail, etc.
4. **Result Display** → Live captions, result cards, projector output
5. **Post-Session** → AgentMail summary, payment receipts, artifacts

### State Management
- **React Query** for server state and caching
- **@nkzw/create-context-hook** for shared app state
- **AsyncStorage** for persistent settings and preferences
- **Convex Realtime** for live session updates

### Security & Compliance
- **Row-Level Security** via Supabase RLS
- **OAuth Integration** for Gmail access
- **PII Tokenization** for privacy protection
- **Audit Logging** for all tool invocations and transactions

## 🎯 Key Components

### VoiceHUD
Real-time voice interaction interface with VU meter, recording states, and network status.

### ProjectorScene
Dual-projector layout support with live captions and result visualization for presentations.

### ToolActivityFeed
Live feed of AI tool executions including Browser Use steps, payment processing, and email composition.

### ConsentBar
Privacy and recording consent management with email opt-in controls.

### ErrorBoundary
Graceful error handling with Interfere integration for self-healing capabilities.

## 🔄 Workflow Reset

The application supports workflow reset functionality to restore clean state:
- Clear active sessions and cached data
- Reset voice permissions and device selections
- Reinitialize AI tool connections
- Restore default settings and preferences

## 📊 Monitoring & Observability

### Real-time Metrics
- Active session count and duration
- Tool execution success/failure rates
- Payment processing status
- Email delivery confirmation
- System latency and performance

### Debugging Tools
- Live log streaming in Operator Console
- DOM snapshot viewer for Browser Use actions
- Tool call timeline with retry attempts
- Interfere patch notifications and rollbacks

## 🚀 Deployment

### Development
```bash
# Start with tunnel for external access
bun run start-rork

# Web-only development
bun run start-web-rork
```

### Production Considerations
- Configure proper environment variables
- Set up Supabase RLS policies
- Enable Convex production deployment
- Configure OAuth callbacks for AgentMail
- Set up monitoring and alerting

## 🤝 Contributing

1. Follow TypeScript strict mode requirements
2. Use proper error boundaries and loading states
3. Implement proper accessibility features
4. Test cross-platform compatibility (iOS, Android, Web)
5. Document new AI tool integrations

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ using React Native, Expo, and cutting-edge AI technologies.