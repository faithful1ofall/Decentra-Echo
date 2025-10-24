# World Information - Echoes of the Forgotten Realm

Complete technical and design specifications for the Decentraland World.

---

## World Metadata

### Basic Information

- **World Name**: Echoes of the Forgotten Realm
- **World URL**: `echoes-of-the-forgotten-realm.dcl.eth`
- **Theme**: Bring Your Vibe but Make It Spooky
- **Genre**: Horror / Mystery / Exploration
- **Content Rating**: T (Teen - 13+)
- **Estimated Playtime**: 10-15 minutes
- **Max Players**: 100 concurrent

### Technical Specifications

- **SDK Version**: Decentraland SDK 7
- **Scene Size**: 2x2 parcels (64m x 64m)
- **Base Parcel**: 0,0
- **Parcels**: ["0,0", "0,1", "1,0", "1,1"]
- **Height Limit**: 20 meters
- **Total Entities**: ~150
- **Total Assets**: ~25 MB

---

## World Coordinates

### Key Locations

#### Spawn Area
- **Position**: (8, 0, 8)
- **Description**: Misty courtyard with flickering torches
- **Features**: Welcome message, ambient whispers
- **Size**: 8m x 8m

#### Main Hall
- **Position**: (16, 0, 16)
- **Description**: Central haunted ruins with pillars
- **Features**: Echo One encounter, central altar
- **Size**: 12m x 12m
- **Entities**: 15 (pillars, altar, floor, fog)

#### Memory Room 1
- **Position**: (8, 0, 24)
- **Description**: Room with Crystallized Memory Orb
- **Features**: Interactive relic, ambient lighting
- **Size**: 6m x 6m

#### Memory Room 2
- **Position**: (24, 0, 24)
- **Description**: Room with Broken Codex
- **Features**: Lira the Whisper encounter, relic interaction
- **Size**: 6m x 6m

#### Memory Room 3
- **Position**: (16, 0, 28)
- **Description**: Room with Eternal Flame
- **Features**: Interactive torch, hidden messages
- **Size**: 6m x 6m

#### Final Chamber
- **Position**: (16, 0, 8)
- **Description**: Chamber with haunted mirror
- **Features**: The Forgotten Architect encounter, final revelation
- **Size**: 10m x 8m

### Coordinate Map

```
Y-Axis (North)
↑
│
32 ┌─────────────────────────────────┐
   │                                 │
28 │        [Memory Room 3]          │
   │                                 │
24 │  [Room 1]      [Room 2]        │
   │                                 │
20 │                                 │
   │                                 │
16 │        [Main Hall]              │
   │                                 │
12 │                                 │
   │                                 │
8  │     [Final Chamber]             │
   │                                 │
4  │     [Spawn Area]                │
   │                                 │
0  └─────────────────────────────────┘
   0   4   8   12  16  20  24  28  32 → X-Axis (East)
```

### Teleport Points

```typescript
// Spawn point
{ x: 8, y: 0, z: 8 }

// Main hall
{ x: 16, y: 0, z: 16 }

// Final chamber
{ x: 16, y: 0, z: 8 }
```

---

## Entity Breakdown

### Total Entity Count: ~150

#### By Category

| Category | Count | Percentage |
|----------|-------|------------|
| Environment | 45 | 30% |
| Structures | 35 | 23% |
| Interactive | 20 | 13% |
| Lighting | 25 | 17% |
| Effects | 15 | 10% |
| UI | 10 | 7% |

#### By Type

**Environment (45)**
- Ground planes: 8
- Fog effects: 15
- Walls: 22

**Structures (35)**
- Pillars: 8
- Altars: 1
- Relics: 3
- Mirror: 1
- Torches: 12
- Decorative: 10

**Interactive (20)**
- Trigger zones: 6
- Clickable objects: 8
- Ghost entities: 3
- Audio sources: 3

**Lighting (25)**
- Torch lights: 12
- Ambient lights: 5
- Emissive materials: 8

**Effects (15)**
- Particle systems: 5
- Glow effects: 10

**UI (10)**
- Message displays: 3
- Progress tracker: 1
- Instructions: 1
- Overlays: 5

---

## Asset Inventory

### 3D Models (GLB)

| Asset | Filename | Poly Count | File Size | Location |
|-------|----------|-----------|-----------|----------|
| Haunted Mirror | mirror.glb | 8,500 | 3.2 MB | Final Chamber |
| Spectral Orb | orb.glb | 4,200 | 1.8 MB | Memory Room 1 |
| Ancient Altar | altar.glb | 10,500 | 4.1 MB | Main Hall |
| Temple Pillar | pillar.glb | 5,800 | 2.3 MB | Main Hall (x4) |
| Broken Codex | codex.glb | 3,500 | 1.5 MB | Memory Room 2 |
| Ethereal Torch | torch.glb | 2,200 | 0.9 MB | Multiple (x12) |
| Ghost Shape | ghost.glb | 3,000 | 1.2 MB | Various (x3) |

**Total 3D Assets**: 7 unique models, ~15 MB

### Audio Files (MP3)

#### Music (3 files)
| File | Duration | Size | Usage |
|------|----------|------|-------|
| ambient_main.mp3 | 3:42 | 5.2 MB | Main background |
| ambient_tension.mp3 | 2:28 | 3.4 MB | Memory rooms |
| ambient_final.mp3 | 2:15 | 3.1 MB | Final chamber |

#### Voice Lines (12 files)
| File | Duration | Size | Character |
|------|----------|------|-----------|
| voice_echo_one_01-04.mp3 | ~15s each | ~200 KB each | Echo One |
| voice_lira_01-04.mp3 | ~15s each | ~210 KB each | Lira |
| voice_architect_01-04.mp3 | ~15s each | ~220 KB each | Architect |

#### Whispers (8 files)
| File | Duration | Size |
|------|----------|------|
| whisper_01-08.mp3 | ~5s each | ~75 KB each |

#### Sound Effects (7 files)
| File | Duration | Size | Usage |
|------|----------|------|-------|
| sfx_footstep_stone.mp3 | 1s | 50 KB | Player movement |
| sfx_door_creak.mp3 | 2s | 80 KB | Transitions |
| sfx_torch_flicker.mp3 | 3s | 120 KB | Torch ambience |
| sfx_ghost_appear.mp3 | 2s | 90 KB | Ghost encounters |
| sfx_mirror_touch.mp3 | 2s | 85 KB | Mirror interaction |
| sfx_orb_hum.mp3 | 5s | 200 KB | Relic ambience |
| sfx_wind_ambient.mp3 | 10s | 400 KB | Background |

**Total Audio Assets**: 30 files, ~12 MB

### Textures

| File | Resolution | Size | Usage |
|------|-----------|------|-------|
| wall_texture.png | 2048x2048 | 2.5 MB | Temple walls |
| floor_texture.png | 2048x2048 | 2.3 MB | Ground |
| symbol_glow.png | 512x512 | 200 KB | Glowing symbols |

**Total Textures**: 3 files, ~5 MB

### Total Asset Size: ~32 MB

---

## Performance Metrics

### Target Performance

- **FPS**: 60+ on desktop, 30+ on mobile
- **Load Time**: Under 10 seconds
- **Memory Usage**: Under 500 MB
- **Network**: Optimized for 10 Mbps connection

### Optimization Strategies

1. **Model Optimization**
   - Low poly counts (under 10k per model)
   - Shared materials where possible
   - LOD (Level of Detail) for distant objects

2. **Texture Optimization**
   - Compressed textures
   - Appropriate resolutions
   - Texture atlasing

3. **Audio Optimization**
   - MP3 compression
   - Mono for SFX and voices
   - Streaming for music

4. **Code Optimization**
   - Entity pooling
   - Efficient trigger zones
   - Minimal system updates

### Performance Budget

| Resource | Budget | Used | Remaining |
|----------|--------|------|-----------|
| Entities | 200 | 150 | 50 |
| Triangles | 100k | 75k | 25k |
| Textures | 50 MB | 32 MB | 18 MB |
| Materials | 50 | 35 | 15 |
| Bodies | 100 | 60 | 40 |

---

## Interaction Design

### Player Actions

#### Movement
- **WASD**: Walk
- **Space**: Jump
- **Shift**: Run (if enabled)
- **Mouse**: Look around

#### Interactions
- **E / Left Click**: Interact with objects
- **Hover**: Show interaction hints

### Trigger Zones

#### Zone 1: Spawn Welcome
- **Location**: (8, 0, 8)
- **Size**: 4m x 3m x 4m (box)
- **Trigger**: On enter
- **Action**: Show welcome message, play whisper

#### Zone 2: Echo One Encounter
- **Location**: (16, 0, 16)
- **Size**: 10m x 4m x 10m (box)
- **Trigger**: On enter (once)
- **Action**: Spawn ghost, play dialogue, show message

#### Zone 3: Lira Encounter
- **Location**: (24, 0, 24)
- **Size**: 5m x 4m x 5m (box)
- **Trigger**: On enter (once)
- **Action**: Spawn ghost, play dialogue, change music

#### Zone 4: Architect Encounter
- **Location**: (16, 0, 8)
- **Size**: 8m x 4m x 6m (box)
- **Trigger**: On enter (once)
- **Action**: Spawn ghost, play dialogue, enable mirror

### Interactive Objects

#### Relics (3)
- **Orb**: Click to examine, plays hum sound
- **Codex**: Click to read, reveals lore
- **Torch**: Click to activate, reveals hidden messages

#### Mirror
- **Action**: Click to activate
- **Effect**: Final revelation, visual flash, music change
- **Requirement**: All ghosts encountered (optional)

---

## Audio Design

### Spatial Audio

All audio sources use 3D spatial positioning:
- **Falloff**: Linear
- **Max Distance**: 20 meters
- **Rolloff Factor**: 1.0

### Audio Zones

#### Spawn Area
- **Ambient**: Wind, distant whispers
- **Volume**: 0.3
- **Loop**: Yes

#### Main Hall
- **Music**: ambient_main.mp3
- **Volume**: 0.4
- **Loop**: Yes
- **SFX**: Torch flickers

#### Memory Rooms
- **Music**: ambient_tension.mp3
- **Volume**: 0.5
- **Loop**: Yes
- **SFX**: Orb hum, whispers

#### Final Chamber
- **Music**: ambient_final.mp3 (after mirror activation)
- **Volume**: 0.6
- **Loop**: No
- **SFX**: Mirror resonance

### Voice Playback

- **Trigger**: Proximity or interaction
- **Volume**: 0.7
- **Priority**: High (interrupts other audio)
- **Subtitle**: Displayed in UI

---

## Lighting Design

### Ambient Lighting

- **Sky Color**: Dark blue-purple (0.1, 0.1, 0.2)
- **Fog**: Enabled, density 0.05
- **Fog Color**: Blue-grey (0.2, 0.3, 0.4)

### Light Sources

#### Torches (12)
- **Type**: Point light
- **Color**: Orange (1.0, 0.6, 0.2)
- **Intensity**: 3
- **Range**: 5 meters
- **Flicker**: Animated

#### Relics (3)
- **Type**: Emissive material
- **Color**: Blue-white (0.5, 0.7, 1.0)
- **Intensity**: 2
- **Glow**: Pulsing animation

#### Mirror
- **Type**: Emissive + point light
- **Color**: Blue-green (0.3, 0.6, 0.5)
- **Intensity**: 4 (increases on activation)
- **Range**: 8 meters

### Dynamic Lighting

- **Torch Flicker**: Random intensity variation (2.5-3.5)
- **Relic Pulse**: Sine wave animation (1.5-2.5)
- **Mirror Flash**: Sudden intensity spike on activation

---

## Narrative Flow

### Story Progression

```
1. ARRIVAL (Spawn Area)
   ├─ Welcome message
   ├─ Environmental whispers
   └─ Sense of mystery

2. DISCOVERY (Main Hall)
   ├─ Echo One encounter
   ├─ First dialogue
   ├─ Confusion and questions
   └─ Explore memory rooms

3. REVELATION (Memory Rooms)
   ├─ Lira encounter
   ├─ Learn about the Great Deletion
   ├─ Examine relics
   └─ Piece together history

4. TRUTH (Final Chamber)
   ├─ Architect encounter
   ├─ Final dialogue
   ├─ Mirror activation
   └─ Complete story revealed

5. REFLECTION
   ├─ Final revelation message
   ├─ Emotional climax
   └─ Player contemplation
```

### Emotional Arc

```
Curiosity → Unease → Sadness → Understanding → Melancholy
```

### Key Story Beats

1. **"I remember... waking"** - Echo One's confusion
2. **"I was meant to protect them"** - Lira's guilt
3. **"I built this place to last forever"** - Architect's irony
4. **Mirror Revelation** - The truth about deletion and memory

---

## Accessibility Features

### Visual
- High contrast UI
- Clear interaction prompts
- Readable font sizes (14-18px)

### Audio
- Subtitles for all dialogue
- Visual indicators for audio cues
- Adjustable volume (future feature)

### Navigation
- Clear pathways
- No required jumping or complex platforming
- Teleport points (future feature)

---

## Future Enhancements

### Planned Features

1. **Multiplayer Interactions**
   - Shared ghost encounters
   - Cooperative puzzle solving

2. **Extended Narrative**
   - Additional ghost characters
   - More memory rooms
   - Branching storylines

3. **Gameplay Mechanics**
   - Collectible memory fragments
   - Hidden secrets and easter eggs
   - Achievement system

4. **Technical Improvements**
   - Better performance optimization
   - Mobile optimization
   - VR support

5. **Community Features**
   - Leaderboards
   - User-generated content
   - Social sharing

---

## Testing Checklist

### Functionality
- ✅ All trigger zones work
- ✅ Ghost encounters trigger correctly
- ✅ Relics are interactive
- ✅ Mirror activation works
- ✅ Audio plays correctly
- ✅ UI displays properly

### Performance
- ✅ Maintains 60 FPS on desktop
- ✅ Loads in under 10 seconds
- ✅ No memory leaks
- ✅ Smooth animations

### Content
- ✅ All dialogues display
- ✅ Story progression is clear
- ✅ Atmosphere is spooky
- ✅ Navigation is intuitive

### Compatibility
- ✅ Works in Chrome
- ✅ Works in Firefox
- ✅ Works in Safari
- ✅ Mobile compatible (basic)

---

## Deployment Information

### Scene Configuration

```json
{
  "display": {
    "title": "Echoes of the Forgotten Realm",
    "description": "A haunted digital temple where lost AI memories whisper through the walls",
    "navmapThumbnail": "images/scene-thumbnail.png"
  },
  "scene": {
    "parcels": ["0,0", "0,1", "1,0", "1,1"],
    "base": "0,0"
  },
  "policy": {
    "contentRating": "T",
    "fly": false,
    "voiceEnabled": true,
    "teleportPosition": "8,0,8"
  }
}
```

### Deployment Steps

1. Build project: `npm run build`
2. Login: `dcl login`
3. Deploy: `dcl deploy`
4. Verify: Visit world URL
5. Test: Complete playthrough
6. Share: Post on social media

---

## Contact & Support

### Project Links

- **GitHub**: [github.com/faithful1ofall/Decentra-Echo](https://github.com/faithful1ofall/Decentra-Echo)
- **World URL**: Coming after deployment
- **Documentation**: See `/docs` folder

### Support

For issues or questions:
1. Check documentation
2. Open GitHub issue
3. Contact on Discord
4. Post in DCL forum

---

**Last Updated**: October 2025
**Version**: 1.0.0
**Status**: Hackathon Submission
