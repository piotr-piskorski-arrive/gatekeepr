# Gatekeeper AI

A proof of concept for an AI-powered gatekeeper that tests users before granting access to a secret society. This mystical interface combines conversational AI with atmospheric design to create an engaging evaluation experience.

## 🎯 Concept

The Gatekeeper AI serves as an ancient artificial intelligence that guards the entrance to the "Ancient Order" - a secret society of wisdom and knowledge. Through natural conversation, the AI evaluates seekers based on their wisdom, ethics, creativity, and character. Only those who demonstrate worthy qualities gain access to the exclusive society.

### 🎭 The Experience

- **Mysterious Atmosphere**: Dark, mystical UI with golden accents creates suspense
- **Conversational Testing**: Natural dialogue with an AI that adapts to responses
- **Character Evaluation**: Multi-dimensional assessment of user qualities
- **Exclusive Access**: Token-based entry to the secret society for successful candidates

## ✨ Features

### Core Functionality
- **🤖 AI-Powered Evaluation**: Uses OpenAI GPT-3.5-turbo to assess user responses through natural conversation
- **🔐 Session Management**: UUID-based session tracking with in-memory storage
- **🎨 Mysterious UI**: Dark theme with custom color palette (`gatekeeper-dark`, `mysterious`, `accent`, `gold`)
- **🛡️ Access Control**: Token-based authentication with 24-hour expiration
- **📱 Responsive Design**: Fully responsive layout that works on all devices
- **⚡ Real-time Chat**: Interactive conversation interface with typing indicators
- **🔑 Cryptographic Identity**: Advanced identity system with name encoding and anonymous authentication
- **🎭 Anonymous Society**: Members interact through cryptographic identities while remaining anonymous
- **✏️ Dynamic Name Changes**: Users can update their chosen name (generates new cryptographic key)

### User Experience
- **🌙 Atmospheric Introduction**: Compelling landing page that sets mysterious tone
- **💬 Natural Dialogue**: Conversational AI that asks probing questions
- **🧠 Multi-criteria Evaluation**: Assesses wisdom, ethics, creativity, humility, and character depth
- **🎭 Dynamic Responses**: AI adapts conversation based on user answers
- **🏆 Reward System**: Successful candidates gain access to exclusive "Ancient Order" page
- **🔑 Identity Creation**: Approved users choose a name and receive a cryptographic identity key
- **🎭 Anonymous Interaction**: Society members interact through cryptographic identities while preserving anonymity
- **✏️ Name Management**: Users can change their chosen name (generates new cryptographic key)
- **💾 Secure Storage**: Cryptographic keys can be exported and securely stored by users

### Technical Features
- **🔄 Session Persistence**: Maintains conversation state across interactions
- **🎯 Smart Routing**: Automatic redirects based on evaluation results
- **📊 Error Handling**: Graceful fallbacks for API failures
- **🔍 Debug Support**: Built-in debugging endpoints for development

## 🚀 Setup

### Prerequisites
- Node.js 18+ 
- OpenAI API key

### Installation

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd gatekeepr
npm install
```

2. **Configure environment variables**:
Create `.env.local` and add your OpenAI API key:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Access the application**:
Open [http://localhost:3000](http://localhost:3000) in your browser

### Development Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎮 How It Works

### The User Journey

1. **🌟 The Threshold**: Users land on a mysterious entrance page explaining the ancient secret society
2. **🔮 The Test**: Users click "Begin the Test" to start their evaluation
3. **💬 The Dialogue**: The Gatekeeper AI engages in 3-5 rounds of conversation
4. **🧩 The Evaluation**: AI assesses responses across multiple dimensions:
   - Wisdom and ethical reasoning
   - Creativity and problem-solving
   - Humility and open-mindedness
   - Depth of character and authenticity
5. **⚖️ The Decision**: Gatekeeper decides to approve or reject based on evaluation
6. **🎪 The Result**: 
   - **Approved**: User receives access token and is redirected to Ancient Order
   - **Rejected**: User sees cryptic rejection message

### Technical Flow

```
User → Landing Page → Session Creation → Chat Interface → AI Evaluation → Decision → Name Selection → Cryptographic Identity → Society Access
```

### 🔑 Cryptographic Identity System

The Gatekeeper AI now features an advanced cryptographic identity system:

**Identity Creation Process:**
1. **Approval**: User passes the Gatekeeper's evaluation
2. **Name Selection**: User chooses their society name
3. **Key Generation**: System creates cryptographic identity containing:
   - Encrypted chosen name
   - Anonymous identifier (public)
   - Digital signature for verification
   - Creation timestamp
4. **Secure Storage**: User receives master key for secure access

**Identity Features:**
- **🔐 AES-256-GCM Encryption**: Military-grade cryptographic security
- **🎭 Anonymous ID**: Public identifier that reveals no personal information
- **✍️ Chosen Name**: User-selected name visible to society members
- **🔑 Master Key**: Single key containing all identity data
- **🔄 Name Changes**: Users can update name (generates new cryptographic key)
- **📱 Portable**: Identity can be exported and imported across devices

**Security Architecture:**
- **HMAC-SHA256**: Digital signatures prevent tampering
- **Authenticated Encryption**: Additional data protection (AAD)
- **Key Derivation**: Secure cryptographic key generation
- **Format Validation**: Prevents malformed key injection

### AI Evaluation Criteria

The Gatekeeper AI uses a sophisticated prompt that evaluates:
- **Wisdom**: Thoughtfulness, insight, and depth of understanding
- **Ethics**: Moral reasoning and value alignment
- **Creativity**: Original thinking and problem-solving approaches
- **Humility**: Open-mindedness and willingness to learn
- **Character**: Authenticity and depth of personality

## 🛠️ Technology Stack

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling with custom theme
- **React Hooks**: State management and effects

### Backend & AI
- **OpenAI API**: GPT-3.5-turbo for conversational AI
- **Next.js API Routes**: Server-side functionality
- **UUID**: Unique session and token generation

### Design System
- **Color Palette**: Custom dark theme with golden accents
- **Typography**: Serif fonts for mysterious feel
- **Animations**: Subtle glow effects and transitions
- **Responsive**: Mobile-first design approach

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── gatekeeper/     # AI evaluation endpoint
│   │   ├── session/        # Session management
│   │   └── validate/      # Token validation
│   ├── society/            # Secret society page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx           # Landing page
├── components/
│   └── GatekeeperChat.tsx  # Chat interface component
├── lib/
│   ├── gatekeeper.ts       # AI evaluation logic
│   └── session.ts         # Session management
└── types/
    └── index.ts           # TypeScript definitions
```

## 🚀 Future Enhancements

### Immediate Improvements
- [ ] **Database Integration**: PostgreSQL/MongoDB for persistent storage
- [ ] **Rate Limiting**: Prevent abuse of the evaluation system
- [ ] **Multiple AI Models**: Support for different AI providers
- [ ] **Voice Interaction**: Speech-to-text and text-to-speech

### Advanced Features
- [ ] **Multiple Gatekeepers**: Different AI personalities (The Sage, The Trickster, The Guardian)
- [ ] **Secret Society Varieties**: Different societies with unique requirements:
  - The Philosophers' Circle
  - The Innovators' Guild
  - The Artists' Collective
  - The Scientists' Society
- [ ] **Progressive Difficulty**: Harder tests for higher society levels
- [ ] **Member Profiles**: Enhanced cryptographic profiles with reputation system
- [ ] **Community Features**: Forums, discussions, events with identity-based interaction
- [ ] **Identity Recovery**: Secure mechanisms for lost cryptographic keys
- [ ] **Multi-Device Sync**: Cryptographic identity synchronization across devices
- [ ] **Reputation System**: Anonymous reputation based on contributions to society
- [ ] **Identity Verification**: Optional zero-knowledge proofs for enhanced anonymity

### Analytics & Admin
- [ ] **Admin Dashboard**: Monitor attempts, success rates, and AI responses
- [ ] **Analytics**: User behavior analysis and conversion tracking
- [ ] **A/B Testing**: Different prompts and evaluation criteria
- [ ] **Content Management**: Dynamic society content and requirements

### Security & Performance
- [ ] **Enhanced Security**: JWT tokens, CSRF protection, input sanitization
- [ ] **Caching**: Redis for session and response caching
- [ ] **Monitoring**: Error tracking and performance metrics
- [ ] **CI/CD**: Automated testing and deployment

## 🔒 Security Considerations

### Current Implementation
- ✅ Environment variable protection for API keys
- ✅ Input validation on API endpoints
- ✅ Session-based access control
- ✅ Token expiration (24 hours)
- ✅ AES-256-GCM encryption for identity data
- ✅ HMAC-SHA256 digital signatures
- ✅ Cryptographic identity generation and verification
- ✅ Anonymous society interaction system
- ✅ Secure key export/import functionality

### Production Recommendations
- **🔐 Authentication**: OAuth2 integration for user accounts
- **🛡️ Security Headers**: CSP, HSTS, and other security headers
- **🚦 Rate Limiting**: Prevent API abuse and brute force attacks
- **📝 Logging**: Comprehensive audit trails
- **🔍 Input Sanitization**: Prevent XSS and injection attacks
- **🌐 HTTPS**: SSL/TLS encryption in production
- **🗃️ Secure Storage**: Encrypted database storage for cryptographic identities
- **🔄 Token Rotation**: Regular token refresh mechanism
- **🔑 Key Management**: Hardware security modules (HSM) for identity keys
- **🎭 Zero-Knowledge Proofs**: Advanced anonymity verification systems
- **🌐 Multi-Region Deployment**: Distributed identity verification infrastructure

## 🐛 Debugging & Development

### Debug Endpoints
- `/api/debug/env` - Check environment variables
- `/api/debug/openai` - Test OpenAI connection
- `server.log` - Real-time server logs

### Common Issues
1. **"Invalid session"**: Server restart clears in-memory sessions
2. **"Gatekeeper is silent"**: OpenAI API key issues or rate limits
3. **Build errors**: Missing dependencies or TypeScript issues

### Development Tips
- Use `npm run dev` for hot reloading
- Check `server.log` for API call debugging
- Test with fresh sessions after server restarts
- Monitor OpenAI API usage and costs

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines and submit pull requests for any enhancements.

---

*"When the student is ready, the Gatekeeper appears."* 🌟