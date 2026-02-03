# Pet Uncle - AI Pet Health Assistant

A mobile-first, camera-first AI pet assistant for Indian pet parents. Pet Uncle provides AI-powered pet health guidance with a strong emphasis on safety and responsible advice.

## Features

- **Camera Symptom Checker**: Capture photos of your pet to get AI-powered health insights
- **Chat Interface**: Ask questions about your pet's health, behavior, or nutrition
- **Conversation History**: Review past conversations and advice
- **Diet Guidance**: Free diet tips and recommendations (with premium custom plans coming soon)
- **Safety First**: Built-in red-flag detection and emergency warnings
- **Works Offline**: Local storage ensures the app works with intermittent connectivity

## Tech Stack

- **Framework**: Expo (React Native) with TypeScript
- **Navigation**: Expo Router (file-based routing)
- **Storage**: AsyncStorage for local persistence
- **AI**: Multimodal AI with mock provider for development
- **Styling**: React Native StyleSheet (no external UI libraries)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo Go app on your mobile device (for testing)
- (Optional) Xcode for iOS development
- (Optional) Android Studio for Android development

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd pet-uncle
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env
   \`\`\`

   Edit `.env` and add your API keys if you have them. The app works without API keys using the mock provider.

4. **Start the development server**
   \`\`\`bash
   npx expo start
   \`\`\`

5. **Run on your device**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `i` for iOS simulator, `a` for Android emulator

## Project Structure

\`\`\`
pet-uncle/
├── app/                    # Expo Router app directory
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home - Camera + Chat
│   │   ├── history.tsx    # Past conversations
│   │   └── diet.tsx       # Diet guidance
│   ├── _layout.tsx        # Root layout
│   ├── camera.tsx         # Camera modal
│   └── +not-found.tsx     # 404 handler
├── components/
│   ├── camera/            # Camera capture components
│   ├── chat/              # Chat UI components
│   ├── common/            # Shared UI components
│   └── response/          # AI response display
├── services/
│   ├── ai/                # AI integration (mock + real)
│   ├── api/               # Backend API client
│   ├── safety/            # Safety layer (red-flags)
│   └── storage/           # AsyncStorage service
├── hooks/                 # Custom React hooks
├── utils/                 # Helper functions
├── constants/             # App constants, prompts
├── types/                 # TypeScript definitions
└── assets/                # Images, fonts
\`\`\`

## Development Commands

\`\`\`bash
# Start development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android

# Run on web
npx expo start --web

# Type check
npm run typecheck

# Lint code
npm run lint
\`\`\`

## API Configuration

The app works in two modes:

### Mock Mode (Default)
Without API keys, the app uses a mock AI provider that returns realistic sample responses. This is perfect for development and demo purposes.

### Real AI Mode
To use actual AI analysis:

1. Get an API key from [Anthropic Console](https://console.anthropic.com/)
2. Add it to your `.env` file:
   \`\`\`
   AI_API_KEY=your_key_here
   \`\`\`
3. Restart the development server

## Safety Features

Pet Uncle prioritizes safety in all interactions:

- **Never diagnoses**: Uses "possible causes" instead of definitive diagnoses
- **Asks clarifying questions**: Gathers more information before providing advice
- **Red flag detection**: Automatically detects emergency symptoms
- **Emergency banners**: Shows urgent warnings for severe symptoms
- **Disclaimer on every response**: Reminds users to consult veterinarians

### Red Flag Symptoms (Trigger Emergency Warning)
- Difficulty breathing
- Seizures or collapse
- Severe bleeding
- Suspected poisoning
- Extreme lethargy
- And more...

## Customization

### Adding New Mock Responses
Edit `services/ai/mockProvider.ts` to add new scenarios.

### Modifying Safety Rules
Edit `services/safety/index.ts` and `constants/index.ts` for safety keywords and thresholds.

### Styling
All colors, spacing, and font sizes are in `constants/index.ts`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run type checking and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Disclaimer

Pet Uncle is not a substitute for professional veterinary care. Always consult a licensed veterinarian for diagnosis and treatment of your pet's health conditions.
