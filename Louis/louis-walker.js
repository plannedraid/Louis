const louis = document.getElementById('louis-walker')

const sprite = document.getElementById('louis-sprite')

const buttonArea = document.querySelector('.button-test-area')

const testButtons = [...document.querySelectorAll('.test-button')]

const buttonMessage = document.getElementById('button-message')

/* -------------------------------- */
/*            IMAGE PATHS           */
/* -------------------------------- */

const WALK_FRAMES = [
  './Media/sprite/Louis-Walk-1.png',
  './Media/sprite/Louis-Walk-2.png',
  './Media/sprite/Louis-Walk-3.png',
  './Media/sprite/Louis-Walk-4.png',
  './Media/sprite/Louis-Walk-5.png',
  './Media/sprite/Louis-Walk-6.png'
]

const IDLE_FRAMES = [
  './Media/sprite/Louis-Idle-1.png',
  './Media/sprite/Louis-Idle-2.png',
  './Media/sprite/Louis-Idle-3.png',
  './Media/sprite/Louis-Idle-4.png'
]

/* -------------------------------- */
/*             SETTINGS             */
/* -------------------------------- */

const LOUIS_SIZE = 150

const EDGE_PADDING = 20

const WALK_SPEED = 95

const BUTTON_RUN_SPEED = 230

const WALK_FRAME_TIME = 125

const RUN_FRAME_TIME = 80

const IDLE_TIMES = [450, 550, 1600, 800]

const SETTLE_TIME = 180

/* -------------------------------- */
/*             POSITION             */
/* -------------------------------- */

let x = 40
let y = 40

let targetX = 40
let targetY = 40

let facing = 1

/* -------------------------------- */
/*              STATE               */
/* -------------------------------- */

let state = 'idle'

let movementAnimation = null

let walkFrameTimer = null

let idleTimer = null

let lastMovementTime = null

/* -------------------------------- */
/*           BUTTON AI              */
/* -------------------------------- */

/*
    True while the button section
    is visible on screen.
*/

let buttonAreaVisible = false

/*
    Prevent Louis from pressing more
    than one button during the same visit.
*/

let buttonPressedThisVisit = false

/*
    The random button Louis has chosen.
*/

let chosenButton = null

/*
    Timer for the message shown after
    he presses something.
*/

let buttonMessageTimer = null

/* -------------------------------- */
/*           PRELOAD IMAGES         */
/* -------------------------------- */

function preloadImages () {
  const allFrames = [...WALK_FRAMES, ...IDLE_FRAMES]

  allFrames.forEach(path => {
    const image = new Image()

    image.src = path
  })
}

/* -------------------------------- */
/*              HELPERS             */
/* -------------------------------- */

function clamp (value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum)
}

/* -------------------------------- */
/*          DRAW POSITION           */
/* -------------------------------- */

function drawLouis () {
  louis.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${facing})`
}

/* -------------------------------- */
/*            SHOW FRAME            */
/* -------------------------------- */

function showFrame (path) {
  sprite.src = path
}

/* -------------------------------- */
/*        CANCEL MOVEMENT           */
/* -------------------------------- */

function cancelMovement () {
  if (movementAnimation) {
    cancelAnimationFrame(movementAnimation)

    movementAnimation = null
  }

  lastMovementTime = null
}

/* -------------------------------- */
/*          WALK ANIMATION          */
/* -------------------------------- */

function startWalkFrames (frameTime = WALK_FRAME_TIME) {
  clearInterval(walkFrameTimer)

  let frame = 0

  showFrame(WALK_FRAMES[frame])

  walkFrameTimer = setInterval(() => {
    frame++

    if (frame >= WALK_FRAMES.length) {
      frame = 0
    }

    showFrame(WALK_FRAMES[frame])
  }, frameTime)
}

function stopWalkFrames () {
  clearInterval(walkFrameTimer)

  walkFrameTimer = null
}

/* -------------------------------- */
/*          IDLE ANIMATION          */
/* -------------------------------- */

function startIdleSequence () {
  cancelMovement()

  stopWalkFrames()

  state = 'idle'

  louis.classList.add('idle')

  clearTimeout(idleTimer)

  let frame = 0

  function showNextIdleFrame () {
    /*
            If Louis has noticed the buttons
            and hasn't chosen one yet,
            button curiosity wins 😂
        */

    if (buttonAreaVisible && !buttonPressedThisVisit) {
      chooseRandomButton()

      return
    }

    showFrame(IDLE_FRAMES[frame])

    const delay = IDLE_TIMES[frame]

    frame++

    if (frame >= IDLE_FRAMES.length) {
      idleTimer = setTimeout(() => {
        if (buttonAreaVisible && !buttonPressedThisVisit) {
          chooseRandomButton()
        } else {
          chooseDestination()
        }
      }, delay)

      return
    }

    idleTimer = setTimeout(showNextIdleFrame, delay)
  }

  showNextIdleFrame()
}

/* -------------------------------- */
/*        WALK → IDLE CHANGE        */
/* -------------------------------- */

function finishWalking () {
  state = 'settling'

  stopWalkFrames()

  showFrame(WALK_FRAMES[1])

  setTimeout(() => {
    /*
            If Louis hasn't already dealt
            with the buttons, do that first.
        */

    if (buttonAreaVisible && !buttonPressedThisVisit) {
      chooseRandomButton()

      return
    }

    showFrame(IDLE_FRAMES[0])

    setTimeout(() => {
      startIdleSequence()
    }, SETTLE_TIME)
  }, 100)
}

/* -------------------------------- */
/*       CHOOSE RANDOM TARGET       */
/* -------------------------------- */

function chooseDestination () {
  /*
        Buttons take priority.
    */

  if (buttonAreaVisible && !buttonPressedThisVisit) {
    chooseRandomButton()

    return
  }

  state = 'choosing'

  louis.classList.remove('idle')

  const maxX = window.innerWidth - LOUIS_SIZE - EDGE_PADDING

  const maxY = window.innerHeight - LOUIS_SIZE - EDGE_PADDING

  const distanceX = -260 + Math.random() * 520

  const distanceY = -170 + Math.random() * 340

  targetX = clamp(x + distanceX, EDGE_PADDING, maxX)

  targetY = clamp(y + distanceY, EDGE_PADDING, maxY)

  if (targetX < x) {
    facing = -1
  } else {
    facing = 1
  }

  drawLouis()

  startWalking()
}

/* -------------------------------- */
/*          START WALKING           */
/* -------------------------------- */

function startWalking () {
  state = 'walking'

  clearTimeout(idleTimer)

  louis.classList.remove('idle')

  startWalkFrames(WALK_FRAME_TIME)

  cancelMovement()

  movementAnimation = requestAnimationFrame(updateMovement)
}

/* -------------------------------- */
/*       NORMAL WALK MOVEMENT       */
/* -------------------------------- */

function updateMovement (timestamp) {
  if (state !== 'walking') {
    return
  }

  /*
        Button section suddenly appears.

        Louis changes plans 😂
    */

  if (buttonAreaVisible && !buttonPressedThisVisit) {
    chooseRandomButton()

    return
  }

  if (lastMovementTime === null) {
    lastMovementTime = timestamp
  }

  const deltaTime = (timestamp - lastMovementTime) / 1000

  lastMovementTime = timestamp

  const dx = targetX - x

  const dy = targetY - y

  const distance = Math.sqrt(dx * dx + dy * dy)

  const step = WALK_SPEED * deltaTime

  if (distance <= step) {
    x = targetX
    y = targetY

    drawLouis()

    finishWalking()

    return
  }

  const directionX = dx / distance

  const directionY = dy / distance

  x += directionX * step

  y += directionY * step

  drawLouis()

  movementAnimation = requestAnimationFrame(updateMovement)
}

/* -------------------------------- */
/*      CHOOSE RANDOM BUTTON        */
/* -------------------------------- */

function chooseRandomButton () {
  if (!buttonAreaVisible || buttonPressedThisVisit) {
    return
  }

  /*
        Pick a random number between
        0 and number-of-buttons minus 1.
    */

  const randomIndex = Math.floor(Math.random() * testButtons.length)

  chosenButton = testButtons[randomIndex]

  runToChosenButton()
}

/* -------------------------------- */
/*      RUN TO CHOSEN BUTTON        */
/* -------------------------------- */

function runToChosenButton () {
  if (!chosenButton || !buttonAreaVisible || buttonPressedThisVisit) {
    return
  }

  clearTimeout(idleTimer)

  cancelMovement()

  stopWalkFrames()

  state = 'running-to-button'

  louis.classList.remove('idle')

  /*
        Faster sprite animation while
        Louis runs toward the button.
    */

  startWalkFrames(RUN_FRAME_TIME)

  updateButtonTarget()

  movementAnimation = requestAnimationFrame(updateButtonMovement)
}

/* -------------------------------- */
/*        BUTTON TARGET POINT       */
/* -------------------------------- */

function updateButtonTarget () {
  if (!chosenButton) {
    return
  }

  const rect = chosenButton.getBoundingClientRect()

  /*
        Place Louis just above the
        chosen button.
    */

  const desiredX = rect.left + rect.width / 2 - LOUIS_SIZE / 2

  const desiredY = rect.top - LOUIS_SIZE + 28

  const maxX = window.innerWidth - LOUIS_SIZE - EDGE_PADDING

  const maxY = window.innerHeight - LOUIS_SIZE - EDGE_PADDING

  targetX = clamp(desiredX, EDGE_PADDING, maxX)

  targetY = clamp(desiredY, EDGE_PADDING, maxY)

  if (targetX < x) {
    facing = -1
  } else {
    facing = 1
  }
}

/* -------------------------------- */
/*        RUN TOWARD BUTTON         */
/* -------------------------------- */

function updateButtonMovement (timestamp) {
  if (state !== 'running-to-button') {
    return
  }

  /*
        If the user scrolls away,
        Louis abandons the mission.
    */

  if (!buttonAreaVisible) {
    chosenButton = null

    stopWalkFrames()

    startIdleSequence()

    return
  }

  /*
        Recalculate button position
        while moving.

        This means scrolling won't
        mess up his destination.
    */

  updateButtonTarget()

  if (lastMovementTime === null) {
    lastMovementTime = timestamp
  }

  const deltaTime = (timestamp - lastMovementTime) / 1000

  lastMovementTime = timestamp

  const dx = targetX - x

  const dy = targetY - y

  const distance = Math.sqrt(dx * dx + dy * dy)

  const step = BUTTON_RUN_SPEED * deltaTime

  if (distance <= step) {
    x = targetX
    y = targetY

    drawLouis()

    pushChosenButton()

    return
  }

  const directionX = dx / distance

  const directionY = dy / distance

  x += directionX * step

  y += directionY * step

  drawLouis()

  movementAnimation = requestAnimationFrame(updateButtonMovement)
}

/* -------------------------------- */
/*        PUSH CHOSEN BUTTON        */
/* -------------------------------- */

function pushChosenButton () {
  if (!chosenButton) {
    return
  }

  state = 'pushing-button'

  cancelMovement()

  stopWalkFrames()

  buttonPressedThisVisit = true

  /*
        Store the chosen button before
        anything gets reset.
    */

  const pressedButton = chosenButton

  showFrame(IDLE_FRAMES[0])

  /*
        Small arrival pause.
    */

  setTimeout(() => {
    pressedButton.click()

    /*
            Happy little Louis 🥰
        */

    showFrame(IDLE_FRAMES[3])

    setTimeout(() => {
      /*
                Forget the button.

                Because buttonPressedThisVisit
                remains TRUE, Louis now returns
                to ordinary wandering even while
                the buttons remain visible.
            */

      chosenButton = null

      startIdleSequence()
    }, 1000)
  }, 300)
}

/* -------------------------------- */
/*       WATCH BUTTON SECTION       */
/* -------------------------------- */

const buttonObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        buttonAreaVisible = true

        /*
                        Louis notices the area
                        immediately.
                    */

        if (!buttonPressedThisVisit) {
          chooseRandomButton()
        }
      } else {
        buttonAreaVisible = false

        /*
                        Reset his memory once
                        the section leaves view.

                        Next visit = new random
                        button.
                    */

        buttonPressedThisVisit = false

        chosenButton = null
      }
    })
  },

  {
    threshold: 0.25
  }
)

buttonObserver.observe(buttonArea)

/* -------------------------------- */
/*        BUTTON RESPONSES          */
/* -------------------------------- */

testButtons.forEach(button => {
  button.addEventListener(
    'click',

    () => {
      clearTimeout(buttonMessageTimer)

      const buttonNumber = button.dataset.buttonNumber

      buttonMessage.textContent = `Louis pressed button ${buttonNumber} 🥰🐾`

      buttonMessageTimer = setTimeout(() => {
        buttonMessage.textContent = ''
      }, 10000)
    }
  )
})

/* -------------------------------- */
/*         WINDOW RESIZING          */
/* -------------------------------- */

window.addEventListener(
  'resize',

  () => {
    const maxX = window.innerWidth - LOUIS_SIZE - EDGE_PADDING

    const maxY = window.innerHeight - LOUIS_SIZE - EDGE_PADDING

    x = clamp(x, EDGE_PADDING, maxX)

    y = clamp(y, EDGE_PADDING, maxY)

    drawLouis()
  }
)

/* -------------------------------- */
/*              START               */
/* -------------------------------- */

window.addEventListener(
  'load',

  () => {
    preloadImages()

    drawLouis()

    showFrame(IDLE_FRAMES[0])

    setTimeout(() => {
      startIdleSequence()
    }, 500)
  }
)
