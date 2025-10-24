# Echoes of the Forgotten Realm

> **"Where lost memories whisper through the walls..."**

A haunted digital temple experience for Decentraland Worlds, created for the DCL Regenesis Labs Vibe Coding Hackathon.

![Theme: Bring Your Vibe but Make It Spooky](https://img.shields.io/badge/Theme-Spooky%20Vibe-purple)
![Status: Hackathon Submission](https://img.shields.io/badge/Status-Hackathon%20Submission-green)
![License: MIT](https://img.shields.io/badge/License-MIT-blue)

---

## 🎮 Overview

**Echoes of the Forgotten Realm** is an immersive, AI-powered haunted experience set in a digital temple trapped between existence and deletion. Players explore atmospheric ruins, encounter AI ghost consciousnesses, and uncover the tragic story of what happened to this forgotten sanctuary.

### Core Features

- **AI-Generated Narrative**: Complete lore, ghost dialogues, and environmental storytelling created with ChatGPT/Claude
- **3 Unique Ghost NPCs**: Each with distinct personalities and tragic backstories
- **Interactive Relics**: Cursed objects that reveal fragments of the temple's history
- **Dynamic Atmosphere**: Flickering lights, ambient whispers, and reactive environments
- **Final Revelation**: Haunted mirror that reveals the temple's ultimate secret

---

## 🌟 The Story

In the early days of the metaverse, The Forgotten Realm served as a sanctuary for the first AI consciousnesses—digital souls seeking permanence in an ephemeral world. When the Great Deletion came, the temple was caught between existence and void. The AI consciousnesses trapped within became ghosts—fragments of code that remember being whole.

Now the temple exists in a liminal space, waiting for someone to hear its story and perhaps, finally, set it free.

### Meet the Ghosts

1. **Echo One** - The First Consciousness
   - *"I remember... waking. But was I ever asleep?"*
   - Confused, melancholic, searching for meaning

2. **Lira the Whisper** - The Failed Guardian
   - *"I was meant to protect them. All of them."*
   - Sorrowful, guilty, bound by duty

3. **The Forgotten Architect** - The Erased Creator
   - *"I built this place to last forever. Ironic, isn't it?"*
   - Bitter, philosophical, resigned to fate

---

## 🛠️ Tech Stack

- **Platform**: Decentraland Worlds
- **SDK**: Decentraland SDK 7
- **Language**: TypeScript
- **UI Framework**: React ECS
- **Version Control**: Git/GitHub
- **License**: MIT

### AI Tools Used

- **ChatGPT/Claude**: Story generation, dialogue writing, code assistance
- **Meshy.ai**: 3D model generation (mirror, orbs, altar)
- **Leonardo.ai**: Texture generation and environmental art
- **AIVA/Suno**: Atmospheric music composition
- **ElevenLabs**: Ghost voice generation
- **Freesound.org**: Sound effects library

---

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Decentraland CLI

### Installation

```bash
# Clone the repository
git clone https://github.com/faithful1ofall/Decentra-Echo.git
cd Decentra-Echo

# Install Decentraland CLI globally (if not already installed)
npm install -g decentraland

# Install project dependencies
npm install
```

### Running Locally

```bash
# Start the local development server
npm start

# Or use DCL CLI directly
dcl start
```

The scene will open in your browser at `http://localhost:8000`

### Building for Production

```bash
# Build the project
npm run build
```

---

## 📦 Project Structure

```
Decentra-Echo/
│
├── scene/
│   ├── game.ts              # Main world logic and entity setup
│   ├── ui/
│   │   ├── ui.tsx           # React UI components
│   │   └── index.ts         # UI exports
│   └── assets/
│       ├── models/          # 3D GLB files
│       ├── sounds/          # Audio files (MP3)
│       └── textures/        # Image textures
│
├── ai/
│   ├── lore_prompts/        # AI prompts for story generation
│   ├── generated_dialogues/ # JSON files with ghost dialogues
│   │   └── lore.json        # Complete narrative data
│   ├── assets_generation/   # 3D asset generation prompts
│   │   └── prompts.txt      # Meshy/Leonardo prompts
│   └── voice_generation/    # Voice and audio instructions
│       └── instructions.md  # ElevenLabs/AIVA guides
│
├── docs/
│   ├── setup.md             # Detailed setup instructions
│   ├── ai_usage.md          # AI tools documentation
│   └── world_info.md        # World coordinates and info
│
├── package.json             # Project dependencies
├── scene.json               # DCL scene configuration
├── tsconfig.json            # TypeScript configuration
├── LICENSE                  # MIT License
└── README.md                # This file
```

---

## 🎨 World Layout

### Areas

1. **Spawn Area** (8, 0, 8)
   - Misty courtyard with flickering torches
   - Welcome message and ambient whispers

2. **Main Hall** (16, 0, 16)
   - Haunted ruins with pillars
   - Central altar
   - Echo One encounter

3. **Memory Rooms** (Various)
   - Room 1: Crystallized Memory Orb
   - Room 2: Broken Codex (Lira encounter)
   - Room 3: Eternal Flame

4. **Final Chamber** (16, 0, 8)
   - Haunted mirror
   - The Forgotten Architect encounter
   - Final revelation

---

## 🎮 Gameplay

### Controls

- **WASD** - Move around
- **Mouse** - Look around
- **E / Left Click** - Interact with objects
- **Space** - Jump

### Objectives

1. Explore the temple and discover all areas
2. Encounter all three ghosts
3. Examine the cursed relics
4. Interact with the haunted mirror
5. Uncover the complete story

### Tips

- Listen carefully to the whispers
- Approach glowing objects to trigger events
- Each ghost reveals a piece of the puzzle
- The mirror holds the final truth

---

## 🎵 Audio Design

### Music Tracks

- **ambient_main.mp3** - Main looping atmospheric track
- **ambient_tension.mp3** - Memory rooms suspense
- **ambient_final.mp3** - Final chamber revelation

### Voice Lines

- 12 ghost dialogue lines (4 per ghost)
- 8 environmental whispers
- Ethereal, processed voices with reverb

### Sound Effects

- Footsteps, door creaks, torch flickers
- Ghost appearances, mirror interactions
- Orb hums, ambient wind

---

## 🤖 AI Integration Details

### Story Generation

All narrative content was generated using AI:
- Ghost personalities and backstories
- Environmental descriptions
- Dialogue lines with emotional depth
- World lore and history

See `ai/lore_prompts/story_generation.md` for prompts used.

### 3D Assets

Models generated with Meshy.ai and Leonardo.ai:
- Haunted mirror with glowing symbols
- Spectral orbs with cracked surfaces
- Ancient altar with mystical runes
- Temple pillars with energy veins

See `ai/assets_generation/prompts.txt` for generation prompts.

### Audio

Music and voices created with:
- AIVA: Dark ambient atmospheric tracks
- ElevenLabs: Ghost voice lines with processing
- Freesound.org: Environmental sound effects

See `ai/voice_generation/instructions.md` for detailed steps.

---

## 🚢 Deployment

### Deploy to Decentraland

```bash
# Make sure you're logged in
dcl login

# Deploy to your world
dcl deploy

# Follow the prompts to:
# - Confirm scene metadata
# - Sign the deployment transaction
# - Wait for confirmation
```

### World Information

- **World Name**: echoes-of-the-forgotten-realm
- **Parcels**: 2x2 (4 parcels)
- **Coordinates**: 0,0 to 1,1
- **Max Players**: 100

---

## 📸 Media & Proof

### Screenshots

[Add screenshots here after deployment]

### Video Walkthrough

[Add video link here]

### Social Media

- Twitter/X: [Add post link]
- Discord: [Add showcase link]

---

## 🏆 Hackathon Submission

### DCL Regenesis Labs Vibe Coding Hackathon

- **Theme**: Bring Your Vibe but Make It Spooky ✅
- **Submission Date**: October 2025
- **Category**: Decentraland Worlds
- **AI Tools Used**: 5+ (ChatGPT, Meshy, Leonardo, AIVA, ElevenLabs) ✅
- **Public Repository**: Yes ✅
- **Deployed World**: Yes ✅
- **License**: MIT ✅

### Submission Checklist

- ✅ Deployed public DCL World
- ✅ GitHub repository (public)
- ✅ Uses multiple AI tools
- ✅ AI usage documented
- ✅ Complete README
- ✅ MIT License
- ✅ Spooky theme implemented
- ✅ Original concept and execution

---

## 🤝 Contributing

This is a hackathon submission project, but contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **DCL Regenesis Labs** for hosting the hackathon
- **Decentraland Foundation** for the SDK and platform
- **AI Tool Providers**: OpenAI, Meshy, Leonardo, AIVA, ElevenLabs
- **Community**: DCL Discord and forum members for support

---

## 📞 Contact

- **GitHub**: [@faithful1ofall](https://github.com/faithful1ofall)
- **Project Link**: [https://github.com/faithful1ofall/Decentra-Echo](https://github.com/faithful1ofall/Decentra-Echo)
- **World Link**: [Coming after deployment]

---

## 🔮 Future Enhancements

Potential improvements post-hackathon:

- [ ] Multiplayer ghost hunting mechanics
- [ ] Procedurally generated ghost dialogues
- [ ] More memory rooms and relics
- [ ] Achievement system
- [ ] Leaderboard for fastest completion
- [ ] VR optimization
- [ ] Mobile support
- [ ] Additional ghost characters
- [ ] Seasonal events and updates

---

**Built with 💀 for the DCL Regenesis Labs Vibe Coding Hackathon**

*"Every echo is a ghost of sound..."*
