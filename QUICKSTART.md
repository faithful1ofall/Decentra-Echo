# Quick Start Guide

Get "Echoes of the Forgotten Realm" running in 5 minutes.

---

## Prerequisites

- Node.js 16+ installed
- Git installed
- 10 minutes of time

---

## Installation (2 minutes)

```bash
# 1. Clone the repository
git clone https://github.com/faithful1ofall/Decentra-Echo.git
cd Decentra-Echo

# 2. Install Decentraland CLI
npm install -g decentraland

# 3. Install dependencies
npm install
```

---

## Run Locally (1 minute)

```bash
# Start the development server
npm start
```

- Browser opens automatically at `http://localhost:8000`
- Click "Start" to enter the world
- Use WASD to move, mouse to look around

---

## What to Expect

### The Experience (10-15 minutes)

1. **Spawn Area** - Misty courtyard with torches
2. **Main Hall** - Meet Echo One, the first ghost
3. **Memory Rooms** - Explore and find relics
4. **Final Chamber** - Discover the truth at the mirror

### Controls

- **WASD** - Move
- **Mouse** - Look around
- **E / Click** - Interact with glowing objects
- **Space** - Jump

### Tips

- Follow the glowing objects
- Listen to the ghost dialogues
- Examine all three relics
- Click the mirror in the final chamber

---

## Project Structure

```
Decentra-Echo/
├── scene/
│   ├── game.ts          # Main game logic
│   ├── ui/              # User interface
│   └── assets/          # 3D models, sounds, textures
├── ai/
│   ├── generated_dialogues/  # Story and dialogues
│   └── assets_generation/    # Asset prompts
├── docs/                # Full documentation
└── README.md            # Project overview
```

---

## Next Steps

### Explore the Code

```bash
# Open in VS Code
code .

# Main files to check:
# - scene/game.ts (game logic)
# - scene/ui/ui.tsx (UI components)
# - ai/generated_dialogues/lore.json (story)
```

### Read Documentation

- [README.md](README.md) - Project overview
- [docs/setup.md](docs/setup.md) - Detailed setup
- [docs/ai_usage.md](docs/ai_usage.md) - AI tools used
- [docs/world_info.md](docs/world_info.md) - World specs

### Make Changes

```bash
# Edit files in scene/
# Save changes
# Browser auto-reloads
```

### Deploy

```bash
# Build the project
npm run build

# Login to Decentraland
dcl login

# Deploy
dcl deploy
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment guide.

---

## Troubleshooting

### Port 8000 in use?

```bash
dcl start --port 8080
```

### Assets not loading?

Assets are placeholders. Generate them using:
- 3D models: See `ai/assets_generation/prompts.txt`
- Audio: See `ai/voice_generation/instructions.md`

### Build errors?

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## Get Help

- **Documentation**: Check `/docs` folder
- **Issues**: [GitHub Issues](https://github.com/faithful1ofall/Decentra-Echo/issues)
- **Discord**: Decentraland #sdk-support

---

## Quick Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Deploy to Decentraland
npm run deploy

# Deploy to Worlds
npm run deploy:world

# Lint code
npm run lint
```

---

**That's it! You're ready to explore the Forgotten Realm. 👻**

*"Where lost memories whisper through the walls..."*
