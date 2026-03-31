# Whot - Nigerian Card Game

A production-grade offline Nigerian card game mobile app built with React Native, Expo SDK 55, and TypeScript.

## 🎮 Game Overview

Whot is a fast-paced card game featuring:

- **Offline-first gameplay** - Works completely offline, no internet required
- **AI opponents** - Play against Beginner or Hard AI
- **Beautiful animations** - Smooth 60fps card animations
- **Local multiplayer** - Play with 2-6 players over WiFi/Hotspot
- **Statistics tracking** - Track games played, wins, and personal bests
- **Haptic feedback & audio** - Immersive game experience
- **Profile system** - Customizable avatar with emojis

## 🛠 Tech Stack

- **Framework**: React Native 0.81.5
- **Expo SDK**: 55.0.0
- **Language**: TypeScript
- **State Management**: Zustand
- **Navigation**: Expo Router
- **Styling**: NativeWind (TailwindCSS)
- **Animations**: React Native Reanimated
- **Storage**: AsyncStorage

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm start        # Start dev server
npm run ios      # Run on iOS
npm run android  # Run on Android
```

### Type Checking

```bash
npm run type-check
```

## 📁 Project Structure

```
whot/
├── app/                 # Expo Router screens & navigation
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── profile-setup.tsx
│   ├── menu.tsx
│   ├── game-modes.tsx
│   ├── gameplay.tsx
│   ├── winner.tsx
│   └── screens/        # Screen components
├── components/          # Reusable UI components
│   ├── WhotCard.tsx
│   ├── Avatar.tsx
│   ├── UI.tsx
│   └── Animations.tsx
├── game/
│   ├── engine/         # Game logic & AI
│   │   ├── types.ts
│   │   ├── deck.ts
│   │   ├── rules.ts
│   │   ├── ai.ts
│   │   └── turn.ts
│   └── network/        # Multiplayer networking
├── store/              # Zustand state management
│   ├── gameStore.ts
│   ├── userStore.ts
│   ├── uiStore.ts
│   └── multiplayerStore.ts
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
│   ├── helpers.ts
│   └── audio.ts
├── assets/             # Images, sounds, avatars
├── config.ts           # App configuration
└── package.json
```

## 🎴 Game Rules

### Special Cards

| Card | Name       | Effect                         |
| ---- | ---------- | ------------------------------ |
| 1    | Hold On    | Play again                     |
| 2    | Pick Two   | Next player draws 2 cards      |
| 5    | Pick Three | Next player draws 3 cards      |
| 8    | Suspension | Skip next player               |
| 14   | Market     | Free cards for waiting players |
| 20   | Whot       | Wild card - choose shape       |

### Gameplay Flow

1. Each player starts with 3 cards
2. Play cards matching the top card by **number** or **shape**
3. If no match, draw cards until playable
4. First to empty hand becomes **SAFE**
5. Other players' cards are counted
6. **Highest score = ELIMINATED**
7. Repeat until only 2 players remain
8. Final match determines **WINNER**

## 🎯 Features

### Implemented ✅

- Complete game engine with Nigerian Whot rules
- AI engine (Beginner & Hard difficulty)
- Profile setup and management
- Statistics tracking (games, wins, scores)
- Beautiful card animations
- Haptic feedback system
- Audio feedback system
- Local storage (AsyncStorage)
- Dark theme UI
- Landscape & portrait support
- Full offline capability

### In Development 🚀

- Local network multiplayer (LAN)
- Device discovery (mDNS)
- Real-time state synchronization
- Multiplayer validation

## 🔧 Configuration

Edit `config.ts` to customize:

```typescript
APP_CONFIG.GAME.MAX_PLAYERS; // Max players (2-6)
APP_CONFIG.GAME.MIN_PLAYERS; // Min players (2)
APP_CONFIG.ANIMATION.CARD_PLAY_DURATION; // Card animation timing
APP_CONFIG.NETWORK.BROADCAST_PORT; // Network port for multiplayer
```

## 🔊 Audio Setup

Place audio files in `assets/sounds/`:

```
card_play.mp3
card_draw.mp3
hold_on.mp3
pick_two.mp3
pick_three.mp3
suspend.mp3
general_market.mp3
whot_card.mp3
game_start.mp3
game_win.mp3
elimination.mp3
ui_click.mp3
tick.mp3
```

The app gracefully handles missing audio files.

## 👤 Avatar Options

8 predefined emoji avatars:

- 😀 😎 🎮 🚀 🤖 👾 🎯 ⚡

Users can also select any emoji during profile setup.

## 🏗 Build for Production

```bash
# iOS
eas build -p ios

# Android
eas build -p android

# Both
eas build
```

## 🎨 Styling

The app uses NativeWind (Tailwind for React Native) with a dark theme:

- Background: #0f0f1e
- Surface: #1e1e2e
- Accent: #ffd700 (Gold)
- Text: #ffffff

## 🧠 AI Engine

Two AI difficulty levels:

### Beginner

- Random card selection
- Basic rule matching
- 50% defense chance

### Hard

- Strategic decision making
- Tracks played cards
- Smart defense strategies
- Hand strength evaluation
- Intelligent Whot card usage

## 💾 Storage

Local data persisted with AsyncStorage:

- User profile (name, avatar, ID)
- Game statistics (wins, losses, scores)
- App settings (audio, haptics, animations)

## 🌐 Multiplayer (In Development)

Features:

- Auto-discover devices on WiFi
- Host creates room
- Other devices join automatically
- Real-time game synchronization
- Move validation
- Disconnect handling

## 🐛 Troubleshooting

**App won't start**

```bash
expo start --clear
rm -rf node_modules && npm install
```

**Audio not working**

- Check device audio settings
- Verify sound files exist in assets/sounds/
- Check app permissions in app.json

**Animations laggy**

- Reduce animation speed in settings
- Update to latest Expo SDK
- Check device performance

**Profile not saving**

- Clear AsyncStorage cache
- Check device storage space
- Reinstall app

## 📄 License

MIT License - Feel free to use and modify

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## 📞 Support

Found a bug? Have a feature idea?
Please [create an issue](http://github.com/your-repo/issues)

---

Made with 💚 for Nigerian card game enthusiasts
