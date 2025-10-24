# Setup Guide - Echoes of the Forgotten Realm

Complete installation and deployment instructions for the Decentraland World project.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Asset Setup](#asset-setup)
4. [Local Development](#local-development)
5. [Building](#building)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

1. **Node.js** (v16 or higher)
   ```bash
   # Check your version
   node --version
   
   # Should output v16.x.x or higher
   ```
   
   Download from: [nodejs.org](https://nodejs.org/)

2. **npm** (comes with Node.js)
   ```bash
   # Check your version
   npm --version
   ```

3. **Git**
   ```bash
   # Check if installed
   git --version
   ```
   
   Download from: [git-scm.com](https://git-scm.com/)

### Recommended Software

- **Visual Studio Code** - For code editing
- **Decentraland Editor** - Visual scene editing (optional)
- **MetaMask** - For deployment authentication

---

## Installation

### Step 1: Clone the Repository

```bash
# Clone via HTTPS
git clone https://github.com/faithful1ofall/Decentra-Echo.git

# Or via SSH
git clone git@github.com:faithful1ofall/Decentra-Echo.git

# Navigate to project directory
cd Decentra-Echo
```

### Step 2: Install Decentraland CLI

```bash
# Install globally
npm install -g decentraland

# Verify installation
dcl --version
```

Expected output: `Decentraland CLI version X.X.X`

### Step 3: Install Project Dependencies

```bash
# Install all dependencies from package.json
npm install

# This will install:
# - @dcl/sdk
# - @dcl/ecs
# - @dcl-sdk/utils
# - TypeScript
# - And other required packages
```

### Step 4: Verify Installation

```bash
# Check if everything is installed correctly
npm run build

# Should compile without errors
```

---

## Asset Setup

The project requires 3D models and audio files to be fully functional.

### 3D Models

Place GLB files in `scene/assets/models/`:

**Required Models:**
- `mirror.glb` - Haunted mirror
- `orb.glb` - Spectral orb
- `altar.glb` - Ancient altar
- `pillar.glb` - Temple pillar
- `codex.glb` - Broken codex
- `torch.glb` - Ethereal torch
- `ghost.glb` - Ghost NPC

**Generation Options:**

1. **AI Generation (Recommended)**
   - Use prompts from `ai/assets_generation/prompts.txt`
   - Generate with Meshy.ai or Leonardo.ai
   - Download as GLB format

2. **Free Assets**
   - Sketchfab (filter: Downloadable, GLB, CC license)
   - Poly Pizza
   - Quaternius free game assets

3. **Manual Creation**
   - Use Blender
   - Export as GLB with embedded textures
   - Keep poly count under 10k per asset

### Audio Files

Place MP3 files in `scene/assets/sounds/`:

**Required Audio:**

Voice Lines:
- `voice_echo_one_01.mp3` through `voice_echo_one_04.mp3`
- `voice_lira_01.mp3` through `voice_lira_04.mp3`
- `voice_architect_01.mp3` through `voice_architect_04.mp3`

Music:
- `ambient_main.mp3`
- `ambient_tension.mp3`
- `ambient_final.mp3`

Sound Effects:
- `sfx_footstep_stone.mp3`
- `sfx_door_creak.mp3`
- `sfx_torch_flicker.mp3`
- `sfx_ghost_appear.mp3`
- `sfx_mirror_touch.mp3`
- `sfx_orb_hum.mp3`
- `sfx_wind_ambient.mp3`

Whispers:
- `whisper_01.mp3` through `whisper_08.mp3`

**Generation Instructions:**
See `ai/voice_generation/instructions.md` for detailed steps.

**Free Alternatives:**
- Freesound.org (CC licensed)
- Zapsplat (free with attribution)
- BBC Sound Effects Library

### Placeholder Assets

For testing without full assets:

```bash
# The project will run with primitive shapes
# Replace with actual assets before final deployment
```

---

## Local Development

### Starting the Development Server

```bash
# Method 1: Using npm script
npm start

# Method 2: Using DCL CLI directly
dcl start

# Method 3: With specific port
dcl start --port 8000
```

### Accessing the Scene

1. Server starts at `http://localhost:8000`
2. Browser opens automatically
3. Click "Start" to enter the world
4. Use WASD to move, mouse to look around

### Hot Reload

The development server supports hot reload:
- Save any `.ts` or `.tsx` file
- Scene automatically rebuilds
- Refresh browser to see changes

### Development Tips

1. **Console Logging**
   ```typescript
   console.log('Debug message')
   ```
   View in browser console (F12)

2. **Scene Boundaries**
   - Stay within 0,0 to 32,32 coordinates
   - Height limit: 20 units

3. **Performance Monitoring**
   - Press `Ctrl + I` in preview to see stats
   - Keep entities under 200 for smooth performance

---

## Building

### Production Build

```bash
# Build optimized version
npm run build

# Output goes to /bin folder
```

### Build Verification

```bash
# Check build output
ls -la bin/

# Should contain:
# - game.js (compiled TypeScript)
# - game.js.map (source maps)
# - scene.json (scene metadata)
```

### Build Optimization

For smaller bundle size:

```typescript
// In tsconfig.json
{
  "compilerOptions": {
    "removeComments": true,
    "sourceMap": false  // Disable for production
  }
}
```

---

## Deployment

### Prerequisites for Deployment

1. **Decentraland Account**
   - Create at [decentraland.org](https://decentraland.org)
   - Connect MetaMask wallet

2. **LAND or World**
   - Own LAND parcels, or
   - Have a Decentraland World

3. **MANA** (for gas fees)
   - Small amount for transaction fees

### Deployment Steps

#### Step 1: Login to Decentraland

```bash
dcl login
```

Follow the prompts:
1. Opens browser for authentication
2. Connect your wallet
3. Sign the message
4. Returns to terminal when complete

#### Step 2: Configure Scene

Edit `scene.json`:

```json
{
  "display": {
    "title": "Echoes of the Forgotten Realm",
    "description": "A haunted digital temple experience",
    "navmapThumbnail": "images/scene-thumbnail.png",
    "favicon": "favicon_asset"
  },
  "contact": {
    "name": "Your Name",
    "email": "your@email.com"
  },
  "owner": "Your Ethereum Address",
  "scene": {
    "parcels": ["0,0", "0,1", "1,0", "1,1"],
    "base": "0,0"
  },
  "communications": {
    "type": "webrtc",
    "signalling": "https://signalling-01.decentraland.org"
  },
  "policy": {
    "contentRating": "T",
    "fly": false,
    "voiceEnabled": true,
    "blacklist": [],
    "teleportPosition": "8,0,8"
  }
}
```

#### Step 3: Deploy

```bash
# Deploy to your world
dcl deploy

# Or deploy to specific coordinates
dcl deploy --target-content https://worlds-content-server.decentraland.org
```

Follow the prompts:
1. Confirm scene information
2. Review parcels
3. Sign deployment transaction
4. Wait for confirmation (1-2 minutes)

#### Step 4: Verify Deployment

```bash
# Check deployment status
dcl info

# Visit your world
# URL format: https://play.decentraland.org/?position=0,0
```

### Deployment to Decentraland Worlds

For Worlds deployment:

```bash
# Deploy to Worlds
dcl deploy --target-content https://worlds-content-server.decentraland.org

# Specify world name
dcl deploy --target echoes-of-the-forgotten-realm.dcl.eth
```

### Post-Deployment

1. **Test the Deployed Scene**
   - Visit the world URL
   - Test all interactions
   - Verify assets load correctly

2. **Share Your World**
   - Get shareable link
   - Post on social media
   - Submit to hackathon

3. **Monitor Performance**
   - Check loading times
   - Verify audio plays correctly
   - Test on different devices

---

## Troubleshooting

### Common Issues

#### Issue: `dcl: command not found`

**Solution:**
```bash
# Reinstall DCL CLI
npm install -g decentraland

# Or use npx
npx decentraland start
```

#### Issue: Port 8000 already in use

**Solution:**
```bash
# Use different port
dcl start --port 8080

# Or kill process using port 8000
# On Mac/Linux:
lsof -ti:8000 | xargs kill -9

# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

#### Issue: Assets not loading

**Solution:**
1. Check file paths in code
2. Verify files exist in `scene/assets/`
3. Check file extensions (case-sensitive)
4. Ensure GLB files are valid:
   ```bash
   # Test GLB file
   npx gltf-validator scene/assets/models/mirror.glb
   ```

#### Issue: TypeScript compilation errors

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Update TypeScript
npm install -D typescript@latest
```

#### Issue: Scene not updating in preview

**Solution:**
1. Hard refresh browser (Ctrl+Shift+R)
2. Clear browser cache
3. Restart development server
4. Check console for errors

#### Issue: Deployment fails

**Solution:**
1. Verify you're logged in: `dcl login`
2. Check scene.json is valid
3. Ensure you own the parcels
4. Check wallet has MANA for gas
5. Try deploying again after a few minutes

### Performance Issues

#### Scene is laggy

**Optimization steps:**
1. Reduce entity count
2. Optimize 3D models (lower poly count)
3. Compress textures
4. Reduce audio file sizes
5. Use object pooling for repeated entities

#### Audio not playing

**Checks:**
1. Verify MP3 format
2. Check file paths
3. Ensure files are under 10MB each
4. Test audio files in media player
5. Check browser audio permissions

### Getting Help

1. **Decentraland Discord**
   - #sdk-support channel
   - #worlds channel

2. **Documentation**
   - [docs.decentraland.org](https://docs.decentraland.org)
   - [SDK Reference](https://docs.decentraland.org/creator/)

3. **GitHub Issues**
   - Open issue in this repository
   - Include error messages and logs

4. **Forum**
   - [forum.decentraland.org](https://forum.decentraland.org)

---

## Development Workflow

### Recommended Workflow

1. **Plan Changes**
   - Sketch out new features
   - Check asset requirements

2. **Develop Locally**
   ```bash
   npm start
   # Make changes
   # Test in browser
   ```

3. **Test Thoroughly**
   - Test all interactions
   - Check performance
   - Verify on different browsers

4. **Build**
   ```bash
   npm run build
   ```

5. **Deploy**
   ```bash
   dcl deploy
   ```

6. **Verify**
   - Test deployed version
   - Share with others for feedback

### Version Control

```bash
# Create feature branch
git checkout -b feature/new-ghost

# Make changes and commit
git add .
git commit -m "Add new ghost character"

# Push to GitHub
git push origin feature/new-ghost

# Create pull request on GitHub
```

---

## Next Steps

After successful setup:

1. Read [ai_usage.md](ai_usage.md) for AI tool integration
2. Check [world_info.md](world_info.md) for world details
3. Explore the code in `scene/game.ts`
4. Customize the experience
5. Deploy and share!

---

**Need help?** Open an issue on GitHub or reach out on Discord!
