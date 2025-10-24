# Deployment Guide

Step-by-step guide to deploy "Echoes of the Forgotten Realm" to Decentraland.

---

## Pre-Deployment Checklist

### 1. Assets Ready
- [ ] All 3D models generated and placed in `scene/assets/models/`
- [ ] All audio files generated and placed in `scene/assets/sounds/`
- [ ] All textures created and placed in `scene/assets/textures/`
- [ ] Total asset size under 50 MB

### 2. Code Complete
- [ ] All TypeScript files compile without errors
- [ ] No console errors in preview
- [ ] All interactions tested
- [ ] Performance acceptable (60 FPS)

### 3. Configuration
- [ ] `scene.json` updated with correct owner address
- [ ] `package.json` version set correctly
- [ ] All dependencies installed
- [ ] Build successful

### 4. Testing
- [ ] Local preview works (`npm start`)
- [ ] All ghost encounters trigger
- [ ] All relics are interactive
- [ ] Mirror activation works
- [ ] Audio plays correctly
- [ ] UI displays properly

---

## Deployment Steps

### Step 1: Final Build

```bash
# Clean previous builds
rm -rf bin/

# Install dependencies
npm install

# Build the project
npm run build

# Verify build
ls -la bin/
```

Expected output in `bin/`:
- `game.js` - Compiled TypeScript
- `game.js.map` - Source maps
- `scene.json` - Scene metadata

### Step 2: Login to Decentraland

```bash
# Login with your wallet
dcl login
```

This will:
1. Open your browser
2. Prompt you to connect MetaMask
3. Ask you to sign a message
4. Return to terminal when complete

Verify login:
```bash
dcl info
```

### Step 3: Update Scene Metadata

Edit `scene.json` and update:

```json
{
  "owner": "0xYourEthereumAddress",
  "contact": {
    "name": "Your Name",
    "email": "your@email.com"
  }
}
```

### Step 4: Choose Deployment Target

#### Option A: Deploy to LAND Parcels

If you own LAND:

```bash
dcl deploy
```

Follow prompts:
1. Confirm scene information
2. Verify parcels (0,0 to 1,1)
3. Sign deployment transaction
4. Wait for confirmation

#### Option B: Deploy to Decentraland Worlds

For Worlds deployment:

```bash
npm run deploy:world
```

Or:

```bash
dcl deploy --target-content https://worlds-content-server.decentraland.org
```

Specify world name:
```bash
dcl deploy --target echoes-of-the-forgotten-realm.dcl.eth
```

### Step 5: Verify Deployment

```bash
# Check deployment status
dcl info

# Get world URL
dcl status
```

Visit your world:
- LAND: `https://play.decentraland.org/?position=0,0`
- Worlds: `https://play.decentraland.org/?realm=echoes-of-the-forgotten-realm.dcl.eth`

---

## Post-Deployment

### 1. Test Deployed Version

Complete a full playthrough:
- [ ] Spawn in correct location
- [ ] Can move around freely
- [ ] All assets load correctly
- [ ] Ghost encounters work
- [ ] Audio plays
- [ ] Mirror activation works
- [ ] No console errors

### 2. Performance Check

Monitor in deployed environment:
- FPS (should be 60+)
- Load time (should be <10s)
- Asset loading (all models visible)
- Audio streaming (no stuttering)

### 3. Share Your World

#### Get Shareable Link

```bash
# For LAND
https://play.decentraland.org/?position=0,0

# For Worlds
https://play.decentraland.org/?realm=echoes-of-the-forgotten-realm.dcl.eth
```

#### Social Media

Post on:
- Twitter/X with #Decentraland #DCLHackathon
- Discord in #showcase channel
- Reddit r/decentraland
- LinkedIn

Example post:
```
🎮 Just deployed "Echoes of the Forgotten Realm" to @decentraland! 

👻 A haunted digital temple where AI ghosts whisper their stories
🤖 Built with AI tools for the DCL Regenesis Labs Hackathon
🔗 Visit: [your-world-url]

#Decentraland #Web3 #Metaverse #AIArt #GameDev
```

#### Create Video Walkthrough

Record a playthrough:
1. Use OBS or similar screen recorder
2. Show all key areas
3. Demonstrate interactions
4. Explain the story
5. Upload to YouTube
6. Share link in hackathon submission

---

## Troubleshooting Deployment

### Issue: "Not logged in"

**Solution:**
```bash
dcl login
# Make sure to complete the browser authentication
```

### Issue: "Insufficient permissions"

**Solution:**
- Verify you own the parcels
- Check wallet has MANA for gas
- Ensure correct wallet is connected

### Issue: "Scene too large"

**Solution:**
```bash
# Check scene size
du -sh scene/

# Optimize assets:
# - Compress textures
# - Reduce poly counts
# - Compress audio files
```

### Issue: "Deployment failed"

**Solution:**
1. Check internet connection
2. Verify scene.json is valid
3. Try again after a few minutes
4. Check Decentraland status page

### Issue: "Assets not loading in deployed scene"

**Solution:**
1. Verify file paths are correct
2. Check file names (case-sensitive)
3. Ensure assets are in correct folders
4. Rebuild and redeploy

---

## Updating Deployed Scene

### Make Changes

```bash
# Make your changes to code/assets
# Test locally
npm start

# Build
npm run build

# Deploy update
dcl deploy
```

### Version Control

```bash
# Commit changes
git add .
git commit -m "Update: description of changes"
git push

# Tag version
git tag -a v1.0.1 -m "Version 1.0.1"
git push --tags
```

---

## Deployment Checklist

### Before Deployment
- [ ] All assets generated
- [ ] Code tested locally
- [ ] Build successful
- [ ] scene.json updated
- [ ] Logged into DCL

### During Deployment
- [ ] Deployment command executed
- [ ] Transaction signed
- [ ] Confirmation received
- [ ] No errors in output

### After Deployment
- [ ] World accessible via URL
- [ ] Full playthrough completed
- [ ] Performance acceptable
- [ ] Shared on social media
- [ ] Submitted to hackathon

---

## Hackathon Submission

### Required Information

1. **Project Name**: Echoes of the Forgotten Realm
2. **GitHub Repository**: https://github.com/faithful1ofall/Decentra-Echo
3. **Deployed World URL**: [Add after deployment]
4. **Video Walkthrough**: [Add YouTube link]
5. **Social Media Post**: [Add Twitter/X link]

### Submission Form

Fill out the hackathon submission form with:
- Project title
- Description (from README)
- GitHub link
- World link
- Video link
- AI tools used (list all 5+)
- Team members
- License (MIT)

### Proof of AI Usage

Include links to:
- `docs/ai_usage.md` - Complete AI documentation
- `ai/` folder - All prompts and generated content
- README section on AI tools

---

## Monitoring & Maintenance

### Analytics

Track:
- Visitor count
- Average session time
- Completion rate
- User feedback

### Updates

Plan for:
- Bug fixes
- Performance improvements
- New content
- Community feedback

### Community

Engage with:
- Discord discussions
- Forum posts
- Social media comments
- GitHub issues

---

## Emergency Rollback

If deployment has critical issues:

```bash
# Revert to previous version
git checkout v1.0.0

# Rebuild
npm run build

# Redeploy
dcl deploy
```

---

## Support

### Need Help?

1. **Documentation**: Check `/docs` folder
2. **GitHub Issues**: Open an issue
3. **Discord**: Ask in #sdk-support
4. **Forum**: Post on forum.decentraland.org

### Common Resources

- [Decentraland Docs](https://docs.decentraland.org)
- [SDK Reference](https://docs.decentraland.org/creator/)
- [Discord](https://dcl.gg/discord)
- [Forum](https://forum.decentraland.org)

---

## Success Criteria

Deployment is successful when:
- ✅ World is accessible via public URL
- ✅ All features work as intended
- ✅ Performance is acceptable
- ✅ No critical bugs
- ✅ Shared on social media
- ✅ Submitted to hackathon

---

**Good luck with your deployment! 🚀**

*"Every echo is a ghost of sound..."*
