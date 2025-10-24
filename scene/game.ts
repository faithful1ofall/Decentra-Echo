import {
  engine,
  Transform,
  MeshRenderer,
  MeshCollider,
  Material,
  AudioSource,
  AvatarAttach,
  AvatarAnchorPointType,
  Entity,
  GltfContainer,
  pointerEventsSystem,
  InputAction,
  PointerEventType,
  PointerEvents,
  Animator,
  TextShape,
  Billboard,
  BillboardMode
} from '@dcl/sdk/ecs'
import { Color4, Quaternion, Vector3 } from '@dcl/sdk/math'
import { setupUi } from './ui/ui'
import * as utils from '@dcl-sdk/utils'

// Import dialogue data
import loreData from '../ai/generated_dialogues/lore.json'

// Game state
let currentGhostIndex = 0
let ghostsEncountered = new Set<string>()
let mirrorActivated = false

// Audio entities
const audioEntities = {
  ambient: engine.addEntity(),
  tension: engine.addEntity(),
  final: engine.addEntity()
}

// Initialize the world
export function main() {
  console.log('Initializing Echoes of the Forgotten Realm...')
  
  // Setup UI
  setupUi()
  
  // Create the world
  createEnvironment()
  createSpawnArea()
  createMainHall()
  createMemoryRooms()
  createFinalChamber()
  
  // Setup audio
  setupAudio()
  
  // Setup ghost encounters
  setupGhostTriggers()
  
  console.log('World initialized successfully!')
}

// Create base environment
function createEnvironment() {
  // Ground plane
  const ground = engine.addEntity()
  Transform.create(ground, {
    position: Vector3.create(16, 0, 16),
    scale: Vector3.create(32, 0.1, 32)
  })
  MeshRenderer.setBox(ground)
  MeshCollider.setBox(ground)
  Material.setPbrMaterial(ground, {
    albedoColor: Color4.create(0.1, 0.1, 0.15, 1)
  })

  // Ambient fog effect (using multiple semi-transparent planes)
  for (let i = 0; i < 5; i++) {
    const fog = engine.addEntity()
    Transform.create(fog, {
      position: Vector3.create(16, 1 + i * 0.5, 16),
      scale: Vector3.create(30, 0.1, 30),
      rotation: Quaternion.fromEulerDegrees(0, i * 20, 0)
    })
    MeshRenderer.setPlane(fog)
    Material.setPbrMaterial(fog, {
      albedoColor: Color4.create(0.2, 0.3, 0.4, 0.1),
      transparencyMode: 1
    })
  }
}

// Create spawn area (misty courtyard)
function createSpawnArea() {
  console.log('Creating spawn area...')
  
  // Spawn point marker (invisible)
  const spawnPoint = engine.addEntity()
  Transform.create(spawnPoint, {
    position: Vector3.create(8, 0.1, 8)
  })

  // Courtyard walls
  const walls = [
    { pos: Vector3.create(8, 2, 4), scale: Vector3.create(8, 4, 0.5) },
    { pos: Vector3.create(8, 2, 12), scale: Vector3.create(8, 4, 0.5) },
    { pos: Vector3.create(4, 2, 8), scale: Vector3.create(0.5, 4, 8) },
    { pos: Vector3.create(12, 2, 8), scale: Vector3.create(0.5, 4, 8) }
  ]

  walls.forEach((wall, index) => {
    const wallEntity = engine.addEntity()
    Transform.create(wallEntity, {
      position: wall.pos,
      scale: wall.scale
    })
    MeshRenderer.setBox(wallEntity)
    MeshCollider.setBox(wallEntity)
    Material.setPbrMaterial(wallEntity, {
      albedoColor: Color4.create(0.15, 0.15, 0.2, 1),
      roughness: 0.9,
      metallic: 0.1
    })
  })

  // Flickering torches
  createTorch(Vector3.create(6, 2, 6))
  createTorch(Vector3.create(10, 2, 6))
  createTorch(Vector3.create(6, 2, 10))
  createTorch(Vector3.create(10, 2, 10))

  // Welcome message trigger
  utils.triggers.addTrigger(
    spawnPoint,
    utils.NO_LAYERS,
    utils.LAYER_1,
    [{ type: 'box', scale: Vector3.create(4, 3, 4) }],
    () => {
      console.log('Player entered spawn area')
      showMessage('Welcome to the Forgotten Realm...', 5)
      playWhisper(0)
    },
    () => {
      console.log('Player left spawn area')
    }
  )
}

// Create main hall with Echo One
function createMainHall() {
  console.log('Creating main hall...')
  
  const hallCenter = Vector3.create(16, 0, 16)

  // Main hall floor
  const hallFloor = engine.addEntity()
  Transform.create(hallFloor, {
    position: Vector3.create(16, 0.1, 16),
    scale: Vector3.create(12, 0.2, 12)
  })
  MeshRenderer.setBox(hallFloor)
  Material.setPbrMaterial(hallFloor, {
    albedoColor: Color4.create(0.12, 0.12, 0.18, 1)
  })

  // Pillars
  const pillarPositions = [
    Vector3.create(12, 3, 12),
    Vector3.create(20, 3, 12),
    Vector3.create(12, 3, 20),
    Vector3.create(20, 3, 20)
  ]

  pillarPositions.forEach(pos => {
    createPillar(pos)
  })

  // Central altar
  createAltar(Vector3.create(16, 0.5, 16))

  // Ghost One encounter zone
  const ghostZone1 = engine.addEntity()
  Transform.create(ghostZone1, {
    position: Vector3.create(16, 1, 16)
  })

  utils.triggers.addTrigger(
    ghostZone1,
    utils.NO_LAYERS,
    utils.LAYER_1,
    [{ type: 'box', scale: Vector3.create(10, 4, 10) }],
    () => {
      if (!ghostsEncountered.has('EchoOne')) {
        encounterGhost('Echo One', 0)
        ghostsEncountered.add('EchoOne')
      }
    }
  )
}

// Create three memory rooms
function createMemoryRooms() {
  console.log('Creating memory rooms...')
  
  const rooms = [
    { center: Vector3.create(8, 0, 24), relic: 'orb' },
    { center: Vector3.create(24, 0, 24), relic: 'codex' },
    { center: Vector3.create(16, 0, 28), relic: 'torch' }
  ]

  rooms.forEach((room, index) => {
    // Room floor
    const floor = engine.addEntity()
    Transform.create(floor, {
      position: Vector3.create(room.center.x, 0.1, room.center.z),
      scale: Vector3.create(6, 0.2, 6)
    })
    MeshRenderer.setBox(floor)
    Material.setPbrMaterial(floor, {
      albedoColor: Color4.create(0.1, 0.1, 0.15, 1)
    })

    // Room walls
    const walls = [
      { pos: Vector3.create(room.center.x, 2, room.center.z - 3), scale: Vector3.create(6, 4, 0.3) },
      { pos: Vector3.create(room.center.x, 2, room.center.z + 3), scale: Vector3.create(6, 4, 0.3) },
      { pos: Vector3.create(room.center.x - 3, 2, room.center.z), scale: Vector3.create(0.3, 4, 6) },
      { pos: Vector3.create(room.center.x + 3, 2, room.center.z), scale: Vector3.create(0.3, 4, 6) }
    ]

    walls.forEach(wall => {
      const wallEntity = engine.addEntity()
      Transform.create(wallEntity, {
        position: wall.pos,
        scale: wall.scale
      })
      MeshRenderer.setBox(wallEntity)
      MeshCollider.setBox(wallEntity)
      Material.setPbrMaterial(wallEntity, {
        albedoColor: Color4.create(0.15, 0.15, 0.2, 1)
      })
    })

    // Relic in center
    createRelic(room.center, room.relic, index)

    // Lira encounter in room 2
    if (index === 1) {
      const ghostZone2 = engine.addEntity()
      Transform.create(ghostZone2, {
        position: room.center
      })

      utils.triggers.addTrigger(
        ghostZone2,
        utils.NO_LAYERS,
        utils.LAYER_1,
        [{ type: 'box', scale: Vector3.create(5, 4, 5) }],
        () => {
          if (!ghostsEncountered.has('Lira')) {
            encounterGhost('Lira the Whisper', 1)
            ghostsEncountered.add('Lira')
          }
        }
      )
    }
  })
}

// Create final chamber with mirror
function createFinalChamber() {
  console.log('Creating final chamber...')
  
  const chamberCenter = Vector3.create(16, 0, 8)

  // Chamber floor
  const floor = engine.addEntity()
  Transform.create(floor, {
    position: Vector3.create(chamberCenter.x, 0.1, chamberCenter.z),
    scale: Vector3.create(10, 0.2, 8)
  })
  MeshRenderer.setBox(floor)
  Material.setPbrMaterial(floor, {
    albedoColor: Color4.create(0.08, 0.08, 0.12, 1)
  })

  // Haunted mirror
  const mirror = engine.addEntity()
  Transform.create(mirror, {
    position: Vector3.create(16, 2, 4),
    scale: Vector3.create(2, 3, 0.2),
    rotation: Quaternion.fromEulerDegrees(0, 0, 0)
  })
  MeshRenderer.setBox(mirror)
  MeshCollider.setBox(mirror)
  Material.setPbrMaterial(mirror, {
    albedoColor: Color4.create(0.1, 0.2, 0.3, 0.8),
    metallic: 1,
    roughness: 0.1,
    transparencyMode: 1,
    emissiveColor: Color4.create(0.1, 0.3, 0.5, 1),
    emissiveIntensity: 2
  })

  // Mirror interaction
  PointerEvents.create(mirror, {
    pointerEvents: [
      {
        eventType: PointerEventType.PET_DOWN,
        eventInfo: {
          button: InputAction.IA_POINTER,
          hoverText: 'Look into the mirror'
        }
      }
    ]
  })

  engine.addSystem(() => {
    const events = pointerEventsSystem.getPointerEvents()
    for (const event of events) {
      if (event.hit?.entityId === mirror && !mirrorActivated) {
        activateMirror()
        mirrorActivated = true
      }
    }
  })

  // Mirror trigger zone for Architect
  const mirrorZone = engine.addEntity()
  Transform.create(mirrorZone, {
    position: chamberCenter
  })

  utils.triggers.addTrigger(
    mirrorZone,
    utils.NO_LAYERS,
    utils.LAYER_1,
    [{ type: 'box', scale: Vector3.create(8, 4, 6) }],
    () => {
      if (!ghostsEncountered.has('Architect')) {
        encounterGhost('The Forgotten Architect', 2)
        ghostsEncountered.add('Architect')
      }
    }
  )
}

// Helper: Create torch
function createTorch(position: Vector3) {
  const torch = engine.addEntity()
  Transform.create(torch, {
    position: position,
    scale: Vector3.create(0.3, 0.8, 0.3)
  })
  MeshRenderer.setCylinder(torch)
  Material.setPbrMaterial(torch, {
    albedoColor: Color4.create(1, 0.6, 0.2, 1),
    emissiveColor: Color4.create(1, 0.5, 0.1, 1),
    emissiveIntensity: 3
  })

  // Flickering effect
  utils.perpetualMotions.startRotation(torch, Quaternion.fromEulerDegrees(0, 45, 0))
}

// Helper: Create pillar
function createPillar(position: Vector3) {
  const pillar = engine.addEntity()
  Transform.create(pillar, {
    position: position,
    scale: Vector3.create(0.8, 6, 0.8)
  })
  MeshRenderer.setCylinder(pillar)
  MeshCollider.setCylinder(pillar)
  Material.setPbrMaterial(pillar, {
    albedoColor: Color4.create(0.2, 0.2, 0.25, 1),
    roughness: 0.8,
    metallic: 0.2
  })

  // Glowing veins effect
  const glow = engine.addEntity()
  Transform.create(glow, {
    position: position,
    scale: Vector3.create(0.85, 6.1, 0.85)
  })
  MeshRenderer.setCylinder(glow)
  Material.setPbrMaterial(glow, {
    albedoColor: Color4.create(0.2, 0.4, 0.6, 0.3),
    emissiveColor: Color4.create(0.2, 0.5, 0.8, 1),
    emissiveIntensity: 1,
    transparencyMode: 1
  })
}

// Helper: Create altar
function createAltar(position: Vector3) {
  const altar = engine.addEntity()
  Transform.create(altar, {
    position: position,
    scale: Vector3.create(2, 1, 2)
  })
  MeshRenderer.setBox(altar)
  MeshCollider.setBox(altar)
  Material.setPbrMaterial(altar, {
    albedoColor: Color4.create(0.15, 0.15, 0.2, 1),
    roughness: 0.9
  })

  // Altar glow
  const altarGlow = engine.addEntity()
  Transform.create(altarGlow, {
    position: Vector3.create(position.x, position.y + 0.6, position.z),
    scale: Vector3.create(1.5, 0.2, 1.5)
  })
  MeshRenderer.setBox(altarGlow)
  Material.setPbrMaterial(altarGlow, {
    albedoColor: Color4.create(0.3, 0.5, 0.7, 0.5),
    emissiveColor: Color4.create(0.3, 0.6, 0.9, 1),
    emissiveIntensity: 2,
    transparencyMode: 1
  })
}

// Helper: Create relic
function createRelic(position: Vector3, type: string, index: number) {
  const relic = engine.addEntity()
  const relicPos = Vector3.create(position.x, position.y + 1.5, position.z)
  
  Transform.create(relic, {
    position: relicPos,
    scale: Vector3.create(0.5, 0.5, 0.5)
  })

  if (type === 'orb') {
    MeshRenderer.setSphere(relic)
  } else if (type === 'codex') {
    MeshRenderer.setBox(relic)
  } else {
    MeshRenderer.setCylinder(relic)
  }

  Material.setPbrMaterial(relic, {
    albedoColor: Color4.create(0.4, 0.6, 0.8, 0.7),
    emissiveColor: Color4.create(0.5, 0.7, 1, 1),
    emissiveIntensity: 3,
    transparencyMode: 1,
    metallic: 0.8,
    roughness: 0.2
  })

  // Floating animation
  utils.perpetualMotions.startTranslation(
    relic,
    relicPos,
    Vector3.create(relicPos.x, relicPos.y + 0.3, relicPos.z),
    2
  )

  // Rotation
  utils.perpetualMotions.startRotation(relic, Quaternion.fromEulerDegrees(0, 90, 0))

  // Interaction
  PointerEvents.create(relic, {
    pointerEvents: [
      {
        eventType: PointerEventType.PET_DOWN,
        eventInfo: {
          button: InputAction.IA_POINTER,
          hoverText: 'Examine relic'
        }
      }
    ]
  })

  engine.addSystem(() => {
    const events = pointerEventsSystem.getPointerEvents()
    for (const event of events) {
      if (event.hit?.entityId === relic) {
        examineRelic(index)
      }
    }
  })
}

// Setup audio system
function setupAudio() {
  console.log('Setting up audio...')
  
  // Note: In production, load actual audio files
  // For now, this is the structure
  
  Transform.create(audioEntities.ambient, {
    position: Vector3.create(16, 2, 16)
  })
  
  // AudioSource.create(audioEntities.ambient, {
  //   audioClipUrl: 'sounds/ambient_main.mp3',
  //   loop: true,
  //   playing: true,
  //   volume: 0.3
  // })
}

// Setup ghost trigger zones
function setupGhostTriggers() {
  console.log('Ghost triggers configured')
}

// Ghost encounter handler
function encounterGhost(ghostName: string, ghostIndex: number) {
  console.log(`Encountered: ${ghostName}`)
  
  const ghost = loreData.ghosts[ghostIndex]
  
  // Play ghost appearance sound
  // playSound('sfx_ghost_appear.mp3')
  
  // Show first dialogue
  showMessage(`${ghostName}: "${ghost.dialogues[0]}"`, 8)
  
  // Play voice line
  // playVoiceLine(ghostName, 0)
  
  // Spawn ghost visual
  spawnGhostVisual(ghostIndex)
}

// Spawn ghost visual representation
function spawnGhostVisual(ghostIndex: number) {
  const positions = [
    Vector3.create(16, 1.5, 16),
    Vector3.create(24, 1.5, 24),
    Vector3.create(16, 1.5, 8)
  ]

  const ghost = engine.addEntity()
  Transform.create(ghost, {
    position: positions[ghostIndex],
    scale: Vector3.create(1, 2, 1)
  })
  MeshRenderer.setCylinder(ghost)
  Material.setPbrMaterial(ghost, {
    albedoColor: Color4.create(0.8, 0.9, 1, 0.3),
    emissiveColor: Color4.create(0.7, 0.8, 1, 1),
    emissiveIntensity: 2,
    transparencyMode: 1
  })

  // Float animation
  utils.perpetualMotions.startTranslation(
    ghost,
    positions[ghostIndex],
    Vector3.create(positions[ghostIndex].x, positions[ghostIndex].y + 0.5, positions[ghostIndex].z),
    3
  )

  // Billboard to face player
  Billboard.create(ghost, { billboardMode: BillboardMode.BM_Y })
}

// Examine relic handler
function examineRelic(index: number) {
  console.log(`Examining relic ${index}`)
  
  const relicData = loreData.relics[index]
  showMessage(`${relicData.name}: ${relicData.description}`, 6)
  
  // Play interaction sound
  // playSound('sfx_orb_hum.mp3')
}

// Activate mirror (final revelation)
function activateMirror() {
  console.log('Mirror activated!')
  
  showMessage(loreData.finalRevelation.message, 12)
  
  // Play final music
  // switchMusic('ambient_final.mp3')
  
  // Visual effect
  const flash = engine.addEntity()
  Transform.create(flash, {
    position: Vector3.create(16, 2, 4),
    scale: Vector3.create(3, 4, 0.1)
  })
  MeshRenderer.setPlane(flash)
  Material.setPbrMaterial(flash, {
    albedoColor: Color4.create(1, 1, 1, 0.8),
    emissiveColor: Color4.create(1, 1, 1, 1),
    emissiveIntensity: 5,
    transparencyMode: 1
  })

  // Remove flash after 2 seconds
  utils.timers.setTimeout(() => {
    engine.removeEntity(flash)
  }, 2000)
}

// Play random whisper
function playWhisper(index: number) {
  const whisper = loreData.environmentalWhispers[index % loreData.environmentalWhispers.length]
  console.log(`Whisper: "${whisper}"`)
  // In production: play actual audio file
}

// Show message to player
function showMessage(text: string, duration: number) {
  console.log(`MESSAGE: ${text}`)
  // This will be handled by UI system
  // For now, just log to console
}

// Start the game
main()
