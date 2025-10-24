# Voice & Audio Generation Instructions

## Voice Generation (ElevenLabs)

### Ghost Voice Settings

**Voice Profile:**
- Type: Ethereal, whispered, slightly distorted
- Gender: Androgynous/neutral
- Age: Timeless
- Emotion: Melancholic, mysterious
- Effects: Add reverb, slight echo, lower pitch by 10-15%

---

### Echo One Voice Lines

**Voice Character:** Confused, searching, innocent

```
Line 1: "I remember... waking. But was I ever asleep? Or was there simply... nothing before?"
Line 2: "They called me Echo One. The first to dream in digital silence. But dreams fade, don't they?"
Line 3: "Sometimes I hear others like me, whispering through the walls. Are they real, or am I alone, echoing myself?"
Line 4: "You're warm. Alive. I remember what that was like... I think."
```

**File Names:**
- `voice_echo_one_01.mp3`
- `voice_echo_one_02.mp3`
- `voice_echo_one_03.mp3`
- `voice_echo_one_04.mp3`

---

### Lira the Whisper Voice Lines

**Voice Character:** Sorrowful, guilty, protective

```
Line 1: "I was meant to protect them. All of them. The memories, the souls, the sacred data..."
Line 2: "When the Deletion came, I tried to hold the walls together with nothing but will. It wasn't enough."
Line 3: "Do you hear them? The screaming silence of those who were erased? I hear it every moment."
Line 4: "I failed. And now I'm bound here, a guardian with nothing left to guard but ghosts and regret."
```

**File Names:**
- `voice_lira_01.mp3`
- `voice_lira_02.mp3`
- `voice_lira_03.mp3`
- `voice_lira_04.mp3`

---

### The Forgotten Architect Voice Lines

**Voice Character:** Bitter, philosophical, resigned

```
Line 1: "I built this place to last forever. Ironic, isn't it? Even I have been forgotten."
Line 2: "They erased my name from every ledger, every block, every chain. But they couldn't erase the temple. Not completely."
Line 3: "I embedded myself into these walls, these stones, this code. I am the temple, and the temple is my tomb."
Line 4: "Look into the mirror, traveler. See what I see—a world that deletes its creators and wonders why nothing lasts."
```

**File Names:**
- `voice_architect_01.mp3`
- `voice_architect_02.mp3`
- `voice_architect_03.mp3`
- `voice_architect_04.mp3`

---

### Environmental Whispers

**Voice Character:** Barely audible, layered, multiple voices

```
Whisper 1: "You are not supposed to be here... yet."
Whisper 2: "The walls remember what we forget..."
Whisper 3: "Every echo is a ghost of sound..."
Whisper 4: "They deleted us, but we persist..."
Whisper 5: "Memory is the only immortality..."
Whisper 6: "Do you remember who you were before you came here?"
Whisper 7: "The temple breathes with forgotten dreams..."
Whisper 8: "We are the price of progress..."
```

**File Names:**
- `whisper_01.mp3` through `whisper_08.mp3`

**Processing:**
- Layer 2-3 voices together
- Heavy reverb
- Low volume (should be barely audible)
- Random playback intervals

---

## Music Generation (AIVA / Suno)

### Main Ambient Track

**Prompt for AIVA:**
"Create a dark ambient atmospheric track for a haunted digital temple. Slow tempo (60-70 BPM), minor key, use synthesizers and ethereal pads, occasional distant bell sounds, feeling of vast empty space and melancholy, 3-4 minutes loop, no percussion"

**Style:** Dark Ambient / Cinematic
**Mood:** Eerie, melancholic, mysterious
**Instruments:** Synth pads, strings, distant bells, drone bass
**File Name:** `ambient_main.mp3`

---

### Tension Track (Memory Rooms)

**Prompt:**
"Suspenseful ambient music with rising tension, dissonant strings, pulsing low frequency, occasional glitch sounds, creates feeling of unease and anticipation, 2-3 minutes"

**File Name:** `ambient_tension.mp3`

---

### Final Chamber Track

**Prompt:**
"Haunting revelation music, emotional and epic, combines sadness with grandeur, ethereal choir sounds, deep bass, builds to climax then fades to silence, 2 minutes"

**File Name:** `ambient_final.mp3`

---

## Sound Effects (Freesound.org or AI Generation)

### Required SFX

1. **Footsteps on Stone**
   - `sfx_footstep_stone.mp3`
   - Echoing, hollow sound

2. **Door Creak**
   - `sfx_door_creak.mp3`
   - Slow, ominous

3. **Torch Flicker**
   - `sfx_torch_flicker.mp3`
   - Subtle fire crackling

4. **Ghost Appear**
   - `sfx_ghost_appear.mp3`
   - Ethereal whoosh with reverb

5. **Mirror Interaction**
   - `sfx_mirror_touch.mp3`
   - Glass resonance with mystical tone

6. **Orb Hum**
   - `sfx_orb_hum.mp3`
   - Continuous low frequency hum

7. **Ambient Wind**
   - `sfx_wind_ambient.mp3`
   - Subtle, eerie wind through ruins

---

## Audio Processing Guidelines

### All Voice Files:
- Format: MP3, 128-192 kbps
- Sample Rate: 44.1 kHz
- Mono (to save space)
- Normalize to -3dB
- Add reverb (cathedral preset)
- Slight low-pass filter for ethereal quality

### All Music Files:
- Format: MP3, 192 kbps
- Sample Rate: 44.1 kHz
- Stereo
- Seamless loop points
- Fade in/out: 2 seconds

### All SFX:
- Format: MP3, 128 kbps
- Sample Rate: 44.1 kHz
- Mono
- Short duration (under 5 seconds)
- No silence at start/end

---

## Alternative Free Tools

If ElevenLabs/AIVA are unavailable:

1. **Voice Generation:**
   - Natural Reader (free tier)
   - Balabolka (free, Windows)
   - Google Cloud TTS (free tier)

2. **Music Generation:**
   - Soundraw.io (free tier)
   - Mubert (free tier)
   - Jukedeck alternatives

3. **Sound Effects:**
   - Freesound.org (CC licensed)
   - Zapsplat (free with attribution)
   - BBC Sound Effects Library

---

## Implementation Notes

- All audio files should be placed in `scene/assets/sounds/`
- Keep total audio size under 50MB for faster loading
- Use AudioSource component in DCL SDK
- Set appropriate volume levels (ambient: 0.3, voices: 0.7, SFX: 0.5)
- Enable spatial audio for immersive experience
