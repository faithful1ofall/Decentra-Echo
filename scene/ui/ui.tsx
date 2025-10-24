import ReactEcs, { UiEntity, Label, Button } from '@dcl/sdk/react-ecs'
import { Color4 } from '@dcl/sdk/math'
import { engine } from '@dcl/sdk/ecs'

// UI State
let currentMessage = ''
let messageVisible = false
let messageTimer: any = null

// Message display component
const MessageDisplay = () => {
  if (!messageVisible) return null

  return (
    <UiEntity
      uiTransform={{
        width: '80%',
        height: 'auto',
        position: { top: '10%', left: '10%' },
        padding: { top: 20, bottom: 20, left: 30, right: 30 }
      }}
      uiBackground={{
        color: Color4.create(0, 0, 0, 0.8)
      }}
    >
      <Label
        value={currentMessage}
        fontSize={18}
        color={Color4.create(0.9, 0.9, 1, 1)}
        textAlign="middle-center"
        uiTransform={{
          width: '100%',
          height: 'auto'
        }}
      />
    </UiEntity>
  )
}

// Title screen component
const TitleScreen = () => {
  return (
    <UiEntity
      uiTransform={{
        width: '100%',
        height: '100%',
        position: { top: 0, left: 0 }
      }}
    >
      <UiEntity
        uiTransform={{
          width: '60%',
          height: 'auto',
          position: { top: '30%', left: '20%' },
          padding: { top: 40, bottom: 40, left: 40, right: 40 }
        }}
        uiBackground={{
          color: Color4.create(0.05, 0.05, 0.1, 0.9)
        }}
      >
        <Label
          value="ECHOES OF THE FORGOTTEN REALM"
          fontSize={32}
          color={Color4.create(0.7, 0.8, 1, 1)}
          textAlign="middle-center"
          uiTransform={{
            width: '100%',
            height: 'auto',
            margin: { bottom: 20 }
          }}
        />
        <Label
          value="Where lost memories whisper through the walls..."
          fontSize={18}
          color={Color4.create(0.6, 0.7, 0.9, 1)}
          textAlign="middle-center"
          uiTransform={{
            width: '100%',
            height: 'auto',
            margin: { bottom: 30 }
          }}
        />
        <Label
          value="Explore the haunted temple and uncover the truth"
          fontSize={14}
          color={Color4.create(0.5, 0.6, 0.8, 1)}
          textAlign="middle-center"
          uiTransform={{
            width: '100%',
            height: 'auto'
          }}
        />
      </UiEntity>
    </UiEntity>
  )
}

// Ghost dialogue component
const GhostDialogue = () => {
  return (
    <UiEntity
      uiTransform={{
        width: '70%',
        height: 'auto',
        position: { bottom: '15%', left: '15%' },
        padding: { top: 25, bottom: 25, left: 35, right: 35 }
      }}
      uiBackground={{
        color: Color4.create(0.1, 0.05, 0.15, 0.85)
      }}
    >
      <Label
        value={currentMessage}
        fontSize={16}
        color={Color4.create(0.85, 0.9, 1, 1)}
        textAlign="middle-left"
        uiTransform={{
          width: '100%',
          height: 'auto'
        }}
      />
    </UiEntity>
  )
}

// Instructions panel
const InstructionsPanel = () => {
  return (
    <UiEntity
      uiTransform={{
        width: '300px',
        height: 'auto',
        position: { top: '20px', right: '20px' },
        padding: { top: 15, bottom: 15, left: 20, right: 20 }
      }}
      uiBackground={{
        color: Color4.create(0, 0, 0, 0.6)
      }}
    >
      <Label
        value="CONTROLS"
        fontSize={16}
        color={Color4.create(0.9, 0.9, 1, 1)}
        textAlign="middle-center"
        uiTransform={{
          width: '100%',
          height: 'auto',
          margin: { bottom: 10 }
        }}
      />
      <Label
        value="WASD - Move\nE - Interact\nMouse - Look around"
        fontSize={12}
        color={Color4.create(0.7, 0.7, 0.8, 1)}
        textAlign="middle-left"
        uiTransform={{
          width: '100%',
          height: 'auto'
        }}
      />
    </UiEntity>
  )
}

// Ghost counter
let ghostsFound = 0
const maxGhosts = 3

const ProgressTracker = () => {
  return (
    <UiEntity
      uiTransform={{
        width: '250px',
        height: 'auto',
        position: { top: '20px', left: '20px' },
        padding: { top: 15, bottom: 15, left: 20, right: 20 }
      }}
      uiBackground={{
        color: Color4.create(0, 0, 0, 0.6)
      }}
    >
      <Label
        value="GHOSTS ENCOUNTERED"
        fontSize={14}
        color={Color4.create(0.9, 0.9, 1, 1)}
        textAlign="middle-center"
        uiTransform={{
          width: '100%',
          height: 'auto',
          margin: { bottom: 8 }
        }}
      />
      <Label
        value={`${ghostsFound} / ${maxGhosts}`}
        fontSize={24}
        color={Color4.create(0.6, 0.8, 1, 1)}
        textAlign="middle-center"
        uiTransform={{
          width: '100%',
          height: 'auto'
        }}
      />
    </UiEntity>
  )
}

// Main UI component
const MainUI = () => {
  return (
    <UiEntity
      uiTransform={{
        width: '100%',
        height: '100%'
      }}
    >
      <ProgressTracker />
      <InstructionsPanel />
      {messageVisible && <GhostDialogue />}
    </UiEntity>
  )
}

// Setup UI system
export function setupUi() {
  ReactEcs.setUiRenderer(MainUI)
  console.log('UI system initialized')
}

// Public functions to control UI
export function showMessage(text: string, duration: number = 5) {
  currentMessage = text
  messageVisible = true

  if (messageTimer) {
    clearTimeout(messageTimer)
  }

  messageTimer = setTimeout(() => {
    messageVisible = false
    currentMessage = ''
  }, duration * 1000)
}

export function hideMessage() {
  messageVisible = false
  currentMessage = ''
  if (messageTimer) {
    clearTimeout(messageTimer)
  }
}

export function updateGhostCount(count: number) {
  ghostsFound = count
}

export function showTitle(duration: number = 5) {
  // Show title screen temporarily
  setTimeout(() => {
    // Hide title
  }, duration * 1000)
}
