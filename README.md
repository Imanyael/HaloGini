# AI Voice Agent Platform

A comprehensive voice-powered AI agent platform with real-time conversation, tool orchestration, payments, and email integration.

## Architecture Overview

### Core Components

- **Voice Interface**: VAPI integration for voice capture and TTS dialog loops
- **AI Models**: GPT-5 for primary reasoning, Claude 4 Sonnet for safety verification
- **Tool Orchestration**: Dedalus MCP gateway for unified tool protocol
- **Browser Automation**: Kernel + Browser Use for live web actions
- **Payments**: Autumn (Stripe-backed) for in-store and online transactions
- **Email Integration**: AgentMail for post-conversation follow-ups
- **Visual Output**: Projector support with dual-screen fallback
- **Self-Healing**: Interfere for runtime patches and error recovery

### Tech Stack

- **Frontend**: React Native with Expo (cross-platform mobile + web)
- **Backend**: Supabase (auth, Postgres, RLS, Edge Functions, Realtime)
- **Voice**: VAPI WebRTC integration
- **Audio Processing**: NumPy for VAD and normalization
- **APIs**: OpenAI Python SDK, Anthropic Python SDK
- **Development**: Cursor + Rork for enhanced dev velocity

## Features

### Voice Interaction
- Real-time voice capture and transcription
- Barge-in support for natural conversation flow
- Multi-language support with automatic detection
- Push-to-talk and continuous listening modes

### AI Agent Capabilities
- Web browsing and form filling
- Automatic payment processing
- Email composition and sending
- Document analysis and summarization
- Error recovery with self-healing code

### Visual Interface
- Live conversation transcripts
- Tool activity monitoring
- Projector mode for presentations
- Dual-screen support with fallback
- Real-time latency monitoring

### Security & Compliance
- Row-level security (RLS) in Supabase
- Minimal PII storage with tokenization
- Payment confirmation workflows
- Audit trails for all tool invocations
- OAuth integration for email services

## Project Structure

```
app/
├── (tabs)/                 # Tab-based navigation
│   ├── index.tsx           # Voice Lobby - main interface
│   ├── sessions.tsx        # Session management
│   ├── payments.tsx        # Payment history
│   ├── emails.tsx          # Email management
│   └── settings.tsx        # App settings
├── session/[id].tsx        # Individual session view
├── payment/[id].tsx        # Payment details
├── projector.tsx           # Projector/presentation mode
└── ops.tsx                 # Operator console

components/
├── VoiceHUD.tsx           # Voice interface controls
├── TurnList.tsx           # Conversation history
├── ToolActivityFeed.tsx   # Real-time tool execution
├── ProjectorScene.tsx     # Projector display logic
├── ConsentBar.tsx         # Privacy and permissions
├── LatencyChip.tsx        # Network performance
└── DeviceSelector.tsx     # Audio device management

providers/
└── AgentProvider.tsx      # Global state management

constants/
└── colors.ts              # Design system colors
```

## Data Model (Supabase)

### Core Tables

- **users**: User authentication and profiles
- **voice_sessions**: VAPI session tracking
- **messages**: Conversation turns with metadata
- **browser_actions**: Web automation logs
- **payments**: Transaction records via Autumn
- **emails**: AgentMail thread management
- **errors**: Error logs with Interfere fixes
- **artifacts**: Generated content (frames, videos, PDFs)

### Edge Functions

- `/voice/webhook`: VAPI event ingestion
- `/payments/webhook`: Autumn payment events
- `/agentmail/webhook`: Email thread updates
- `/browser/execute`: Kernel/Browser Use gateway
- `/interfere/hook`: Error patch reports

## Key User Flows

### 1. Voice → Research → Email
1. User speaks request
2. Agent searches web via Browser Use
3. Results compiled and summarized
4. AgentMail sends recap with links

### 2. Voice → Purchase → Receipt
1. User requests to buy item
2. Browser Use fills shopping cart
3. Autumn processes Stripe payment
4. Receipt stored and emailed

### 3. Error Recovery
1. Tool call fails (404, timeout, etc.)
2. Interfere detects and patches
3. Retry with fix applied
4. Success logged for future reference

## Environment Setup

```bash
# Install dependencies
bun install

# Start development server
bun expo start
```

### Required Environment Variables

```env
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
VAPI_API_KEY=
AGENTMAIL_API_KEY=
AUTUMN_API_KEY=
KERNEL_BROWSER_TOKEN=
DEDALUS_MCP_TOKEN=
INTERFERE_TOKEN=
```

## Development Roadmap

### Phase 1: Voice MVP (Week 1)
- VAPI integration
- GPT-5 conversation loop
- Basic AgentMail notes
- Supabase persistence

### Phase 2: Actions & Payments (Week 2)
- Kernel + Browser Use integration
- Autumn payment processing
- Receipt generation

### Phase 3: Reliability (Week 3)
- Interfere error handling
- Claude 4 Sonnet verification
- Comprehensive logging

### Phase 4: Visuals & Hardware (Week 4)
- Projector mode optimization
- Dual-screen support
- 3D/2D rendering pipeline

## API Integration

### AI Services
- **Text Generation**: `https://toolkit.rork.com/text/llm/`
- **Image Generation**: `https://toolkit.rork.com/images/generate/`
- **Speech-to-Text**: `https://toolkit.rork.com/stt/transcribe/`

### Voice Processing
- VAPI WebRTC for real-time audio
- expo-av for mobile recording
- Web Audio API for browser recording
- Automatic format conversion (WAV/M4A)

## Testing & Quality Assurance

### Acceptance Tests
1. "Find hours → read aloud → email notes"
2. "Buy item → payment → receipt"
3. Error injection → Interfere recovery
4. Projector display with fallback

### Monitoring
- Real-time latency tracking
- Tool execution logging
- Payment flow auditing
- Email delivery confirmation

## Security Considerations

- Minimal PII storage with tokenization
- Payment confirmation required (voice + text)
- Email opt-out mechanisms
- Comprehensive audit trails
- Row-level security enforcement

## Contributing

1. Follow TypeScript strict mode
2. Use explicit type annotations
3. Add testId attributes for UI testing
4. Include comprehensive error handling
5. Log all operations for debugging

## License

[Add your license information here]

## Support

For technical support or questions about the platform, please refer to the operator console at `/ops` for real-time system monitoring and debugging tools.