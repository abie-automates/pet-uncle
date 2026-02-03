# CLAUDE.md - Pet Uncle AI App

## Project Overview

Pet Uncle is a mobile-first, camera-first AI pet assistant targeting Indian pet parents. The app provides AI-powered pet health guidance with a strong emphasis on safety and responsible advice.

**Core Principle**: Never diagnose - only suggest possible causes, ask clarifying questions, and recommend professional vet consultation when appropriate.

## Tech Stack

- **Mobile Framework**: Expo (React Native) with TypeScript
- **Backend**: Node.js/Express or Next.js API routes
- **Database**: Firebase or Supabase
- **AI**: Multimodal model (image + text) with moderation layer
- **Language**: TypeScript throughout

## Project Structure (Planned)

```
pet-uncle/
├── app/                    # Expo Router app directory
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home - Camera + Chat screen
│   │   ├── history.tsx    # Past conversations
│   │   └── profile.tsx    # User profile & pets
│   ├── _layout.tsx        # Root layout
│   └── +not-found.tsx     # 404 handler
├── components/
│   ├── camera/            # Camera capture components
│   ├── chat/              # Chat UI components
│   ├── common/            # Shared UI components
│   └── response/          # AI response display components
├── services/
│   ├── ai/                # AI integration layer
│   ├── api/               # Backend API client
│   └── storage/           # Firebase/Supabase client
├── hooks/                 # Custom React hooks
├── utils/                 # Helper functions
├── constants/             # App constants, prompts
├── types/                 # TypeScript type definitions
└── assets/                # Images, fonts
```

## Development Commands

```bash
# Install dependencies
npm install

# Start Expo development server
npx expo start

# Run on iOS simulator
npx expo run:ios

# Run on Android emulator
npx expo run:android

# Run tests
npm test

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

## Key Features & Implementation Notes

### 1. Camera Symptom Checker
- Home screen = live camera preview + bottom chat sheet
- One-tap capture button
- Flow: capture → analyze → clarifying questions → safe advice
- Always show disclaimer on responses

### 2. AI Response Structure
Every AI response must follow this format:
- **Summary**: Brief overview of the observation
- **Questions**: Clarifying questions to ask the user
- **Possible Causes**: Never say "diagnosis" - use "possible causes"
- **What To Do Now**: Actionable next steps
- **Red Flags**: Warning signs requiring immediate vet attention

### 3. Nutrition Advisor
- Free general diet guidance
- Upsell path to custom diet plan (paid feature)

### 4. Behavior Assistant
- Behavioral guidance and training tips
- Non-diagnostic advice only

## Safety Rules (CRITICAL)

These rules MUST be enforced in all AI interactions:

1. **Never diagnose** - Always use phrases like "possible causes" or "this could indicate"
2. **Always ask clarifying questions** when uncertain about symptoms
3. **Escalate to vet** for any red flag symptoms
4. **Show emergency banner** for severe symptoms (difficulty breathing, seizures, collapse, etc.)
5. **Add disclaimer** to EVERY response: "This is not veterinary advice. Please consult a licensed veterinarian for diagnosis and treatment."

### Red Flag Symptoms (Require Immediate Vet Warning)
- Difficulty breathing
- Seizures or collapse
- Severe bleeding
- Unable to urinate/defecate for extended periods
- Suspected poisoning
- Severe trauma
- Loss of consciousness
- Extreme lethargy or unresponsiveness

## Code Conventions

### TypeScript
- Strict mode enabled
- Explicit return types on functions
- Use interfaces for object shapes, types for unions/primitives
- No `any` - use `unknown` and narrow types

### React/React Native
- Functional components only
- Custom hooks for reusable logic
- Keep components small and focused
- Use React Native's built-in accessibility props

### Naming Conventions
- Files: `kebab-case.tsx` for components, `camelCase.ts` for utilities
- Components: `PascalCase`
- Functions/variables: `camelCase`
- Constants: `SCREAMING_SNAKE_CASE`
- Types/Interfaces: `PascalCase` with `I` prefix for interfaces optional

### File Organization
- One component per file
- Co-locate tests with source files (`*.test.ts`)
- Keep related files in feature folders

## Testing Strategy

- Unit tests for utilities and hooks
- Component tests for UI components
- Integration tests for critical user flows
- Test safety rules enforcement in AI response handling

## Environment Variables

```
# AI Service
AI_API_KEY=
AI_MODEL_ID=

# Firebase/Supabase
DATABASE_URL=
STORAGE_BUCKET=

# Feature Flags
ENABLE_PAID_FEATURES=false
```

## Monetization Integration Points

1. **Custom Diet Plan** - Paywall after free advice
2. **Vet Consult Booking** - Optional paid feature
3. **Affiliate/Marketplace** - Product recommendations

## AI Assistant Guidelines

When working on this codebase:

1. **Safety First**: Any changes to AI response handling must preserve safety rules
2. **Mobile Performance**: Keep bundle size minimal, lazy load where possible
3. **Offline Consideration**: Design for intermittent connectivity (common in India)
4. **Localization Ready**: Structure for future Hindi/regional language support
5. **Test Coverage**: Add tests for any new features, especially safety-related logic
6. **Minimal Dependencies**: Prefer native solutions over adding packages

## Common Tasks

### Adding a New Feature
1. Create feature folder under `components/` or `app/`
2. Define types in `types/`
3. Add tests
4. Update this CLAUDE.md if architecture changes

### Modifying AI Responses
1. Review safety rules above
2. Ensure disclaimer is always present
3. Test with edge cases (severe symptoms, unclear images)
4. Verify red flag detection still works

### Backend API Changes
1. Update type definitions
2. Handle network errors gracefully
3. Add loading states in UI
4. Consider offline fallback behavior
