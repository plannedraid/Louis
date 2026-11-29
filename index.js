/* ------------------------------
   BASIC ELEMENTS
------------------------------ */

const startButton = document.getElementById('start-button')

const russianButton = document.getElementById('russian-button')

const startScreen = document.getElementById('start-screen')

const louisVideos = [
  // CHRISTMAS
  'Media/Louis (8).mp4',
  'Media/Louis (9).mp4',

  // YOUNG LOUIS 🥰
  'Media/Louis (10).mp4',
  'Media/Louis (11).mp4',
  'Media/Louis (12).mp4',
  'Media/Louis (13).mp4',
  'Media/Louis (14).mp4',
  'Media/Louis (15).mp4',
  'Media/Louis (16).mp4',
  'Media/Louis (17).mp4',
  'Media/Louis (18).mp4',
  'Media/Louis (19).mp4',

  // NORMAL LOUIS
  'Media/Louis (3).MP4',
  'Media/Louis (4).mp4',
  'Media/Louis (5).mp4',
  'Media/Louis (20).mp4',
  'Media/Louis (23).mp4',
  'Media/Louis (24).mp4',
  'Media/Louis (25).mp4',
  'Media/Louis (26).mp4',
  'Media/Louis (27).mp4',
  'Media/Louis (28).MP4',
  'Media/IMG_6396.MOV',
  'Media/IMG_6398.MOV',

  // AI CHAOS 😂
  'Media/Louis (1).MP4',
  'Media/Louis (2).MP4',
  'Media/Louis (6).mp4',
  'Media/Louis (21).mp4',
  'Media/Louis (22).mp4'
]

let siteStarted = false

let celebrationStopped = false

let celebrationTimer = null

/* ------------------------------
   SHOW START BUTTONS
------------------------------ */

setTimeout(() => {
  startButton.classList.add('show')

  russianButton.classList.add('show')
}, 5000)

/* ------------------------------
   RUSSIAN TEXT
------------------------------ */

const russianText = {
  introKicker: 'С чего всё началось 🐾',

  introText:
    'Один из первых маленьких намёков на то, что Луи скоро появится 🥰<br>Я всё ещё не на 100% уверен в точной дате, когда он появился дома, но, похоже, это случилось вскоре после ноября ❤️',

  heroTitle: 'С днём появления дома<br>Луи 🥰🐾',

  heroText: 'Небольшой праздник для одного<br>очень особенного котика ❤️',

  momentsTitle: 'Маленькие моменты с Луи 🐾',

  memoryOne:
    'Маленький рождественский Луи 🥰🎄<br>И его самый первый пост тоже 🥹❤️',

  memoryTwo: 'Занятой малыш помогает маме собираться 🐾🥰',

  memoryThree: 'Лежит рядом с мамой 🥰❤️',

  featureCaption: 'Пушистый маленький инспектор на службе 🥰🐾',

  galleryTitle: 'Небольшая галерея Луи 🥰🐾',

  gallerySubtitle: 'Потому что трёх фотографий было явно недостаточно 😅❤️',

  christmasTitle: 'Рождественский Луи 🎄🥰',

  loungerTitle: 'Профессиональный лежебока 😴🐾',

  adventuresTitle: 'Маленькие приключения Луи 🥰🐾',

  endingTitle: 'Одно маленькое спасибо ❤️',

  endingThankyou: 'Спасибо, что заботишься о Натали 🥰❤️',

  endingText:
    'Я знаю, как сильно она тебя любит, и очень мило видеть, сколько радости ты приносишь в её жизнь 🐾 Надеюсь, тебя очень-очень побалуют в твой особенный день 🥰',

  endingFinal: 'С праздником, Луи ❤️',

  louisBoopNote: 'Псс... погладь маленького Луи 🥰🐾'
}

/* ------------------------------
   SWITCH TO RUSSIAN
------------------------------ */

function switchToRussian () {
  document.documentElement.lang = 'ru'

  document.getElementById('intro-kicker').innerHTML = russianText.introKicker

  document.getElementById('intro-text').innerHTML = russianText.introText

  document.getElementById('hero-title').innerHTML = russianText.heroTitle

  document.getElementById('hero-text').innerHTML = russianText.heroText

  document.getElementById('moments-title').innerHTML = russianText.momentsTitle

  document.getElementById('memory-one').innerHTML = russianText.memoryOne

  document.getElementById('memory-two').innerHTML = russianText.memoryTwo

  document.getElementById('memory-three').innerHTML = russianText.memoryThree

  document.getElementById('feature-caption').innerHTML =
    russianText.featureCaption

  document.getElementById('gallery-title').innerHTML = russianText.galleryTitle

  document.getElementById('gallery-subtitle').innerHTML =
    russianText.gallerySubtitle

  document.getElementById('christmas-title').innerHTML =
    russianText.christmasTitle

  document.getElementById('lounger-title').innerHTML = russianText.loungerTitle

  document.getElementById('adventures-title').innerHTML =
    russianText.adventuresTitle

  document.getElementById('ending-title').innerHTML = russianText.endingTitle

  document.getElementById('ending-thankyou').innerHTML =
    russianText.endingThankyou

  document.getElementById('ending-text').innerHTML = russianText.endingText

  document.getElementById('ending-final').innerHTML = russianText.endingFinal

  document.getElementById('louis-boop-note').innerHTML =
    russianText.louisBoopNote
}

/* ------------------------------
   START SITE
------------------------------ */

function beginSite () {
  if (siteStarted) return

  siteStarted = true

  document.body.classList.add('started')

  startScreen.classList.add('hidden')

  createVideoRain()

  startCelebration()

  startWanderingLouis()

  requestAnimationFrame(() => {
    updateLouisGalleryVisibility()
  })
}

startButton.addEventListener('click', () => {
  beginSite()
})

russianButton.addEventListener('click', () => {
  switchToRussian()

  beginSite()
})

/* ------------------------------
   LARGE RANDOM PAWS
------------------------------ */

function createPawScatter (selector, amount) {
  const section = document.querySelector(selector)

  if (!section) return

  const layer = section.querySelector('.paw-scatter')

  if (!layer) return

  for (let i = 0; i < amount; i++) {
    const paw = document.createElement('span')

    paw.className = 'paw-print'

    const x = 4 + Math.random() * 92

    const y = 4 + Math.random() * 92

    const size = 80 + Math.random() * 55

    const rotation = -55 + Math.random() * 110

    const opacity = 0.08 + Math.random() * 0.09

    paw.style.left = `${x}%`

    paw.style.top = `${y}%`

    paw.style.width = `${size}px`

    paw.style.height = `${size}px`

    paw.style.opacity = opacity

    paw.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`

    layer.appendChild(paw)
  }
}

createPawScatter('#hero', 25)

createPawScatter('.louis-memories', 40)

createPawScatter('.louis-gallery', 30)

createPawScatter('.louis-ending', 20)

/* ------------------------------
   LOUIS VIDEO RAIN
------------------------------ */

function createVideoRain () {
  const rainContainer = document.getElementById('video-rain')

  let currentVideo = 0

  const sideDelay = 2000

  const pairDelay = 4000

  const fallSpeed = 18

  function spawnLouis (side) {
    const video = document.createElement('video')

    video.src = louisVideos[currentVideo]

    video.autoplay = true

    video.loop = true

    video.muted = true

    video.playsInline = true

    video.classList.add('raining-video')

    if (side === 'left') {
      video.style.left = '6%'
    } else {
      video.style.right = '6%'
    }

    const angle = currentVideo % 2 === 0 ? '-45deg' : '45deg'

    video.style.setProperty('--angle', angle)

    video.style.animationDuration = `${fallSpeed}s`

    rainContainer.appendChild(video)

    setTimeout(() => {
      video.remove()
    }, fallSpeed * 1000)

    currentVideo++

    if (currentVideo >= louisVideos.length) {
      currentVideo = 0
    }
  }

  function spawnPair () {
    spawnLouis('left')

    setTimeout(() => {
      spawnLouis('right')
    }, sideDelay)

    setTimeout(spawnPair, sideDelay + pairDelay)
  }

  spawnPair()
}

/* ------------------------------
   CELEBRATION
------------------------------ */

function startCelebration () {
  if (celebrationTimer) return

  celebrationStopped = false

  const layer = document.getElementById('celebration-layer')

  function burst () {
    if (celebrationStopped) return

    const x = 10 + Math.random() * 80

    const y = 10 + Math.random() * 60

    const colors = ['#ffffff', '#ff1744', '#ff69b4', '#ffd700', '#00e5ff', '#76ff03', '#b388ff', '#ff9100']

    for (let i = 0; i < 30; i++) {
      const piece = document.createElement('div')

      const angle = (Math.PI * 2 * i) / 30

     const distance = 120 + Math.random() * 150

      const size = 8 + Math.random() * 9

      Object.assign(piece.style, {
        position: 'absolute',

        left: `${x}%`,

        top: `${y}%`,

        width: `${size}px`,

        height: `${size}px`,

        borderRadius: Math.random() > 0.5 ? '50%' : '2px',

        background: colors[Math.floor(Math.random() * colors.length)],

        opacity: '1',

        transform: 'translate(-50%, -50%)',

        transition: 'transform 1.2s ease-out, opacity 1.2s ease-out'
      })

      layer.appendChild(piece)

      requestAnimationFrame(() => {
        piece.style.transform = `translate(calc(-50% + ${
          Math.cos(angle) * distance
        }px), calc(-50% + ${Math.sin(angle) * distance}px)) rotate(${
          Math.random() * 360
        }deg)`

        piece.style.opacity = '0'
      })

      setTimeout(() => {
        piece.remove()
      }, 1300)
    }
  }

  burst()

  celebrationTimer = setInterval(() => {
    burst()

    if (Math.random() > 0.45) {
      setTimeout(() => {
        if (!celebrationStopped) {
          burst()
        }
      }, 350)
    }
  }, 1400)
}

/* ------------------------------
   STOP CELEBRATION
------------------------------ */

function stopCelebration () {
  if (celebrationStopped) return

  celebrationStopped = true

  clearInterval(celebrationTimer)

  celebrationTimer = null

  document.getElementById('celebration-layer').innerHTML = ''
}

/* ------------------------------
   STOP EFFECTS AFTER SCROLLING
------------------------------ */

const effectsStopAt = 300

window.addEventListener('scroll', () => {
  if (!siteStarted) return

  if (window.scrollY >= effectsStopAt) {
    stopCelebration()
  } else if (celebrationStopped) {
    startCelebration()
  }
})

/* ------------------------------
   GALLERIES
------------------------------ */

const galleries = {
  christmas: {
    images: [
      'Media/Little Louis (13).jpg',
      'Media/Little Louis (21).jpg',
      'Media/Little Louis (22).jpg',
      'Media/Little Louis (23).jpg',
      'Media/Little Louis (24).jpg',
      'Media/Little Louis (25).jpg'
    ],

    index: 0
  },

  lounger: {
    images: [
      'Media/Little Louis (5).jpg',
      'Media/Little Louis (6).jpg',
      'Media/Little Louis (10).jpg',
      'Media/Little Louis (14).jpg',
      'Media/Little Louis (15).jpg',
      'Media/Little Louis (16).jpg',
      'Media/Little Louis (18).jpg',
      'Media/Little Louis (19).jpg',
      'Media/Little Louis (20).jpg'
    ],

    index: 0
  },

  adventures: {
    images: [
      'Media/Little Louis (1).jpeg',
      'Media/Little Louis (1).jpg',
      'Media/Little Louis (2).jpg',
      'Media/Little Louis (3).jpg',
      'Media/Little Louis (4).jpg',
      'Media/Little Louis (7).jpg',
      'Media/Little Louis (8).jpg',
      'Media/Little Louis (9).jpg',
      'Media/Little Louis (11).jpg',
      'Media/Little Louis (12).jpg',
      'Media/Little Louis (17).jpg'
    ],

    index: 0
  }
}

/* ------------------------------
   UPDATE GALLERY
------------------------------ */

function updateGallery (name) {
  const gallery = galleries[name]

  document.getElementById(`${name}-image`).src = gallery.images[gallery.index]

  document.getElementById(`${name}-counter`).textContent = `${
    gallery.index + 1
  } / ${gallery.images.length}`
}

/* ------------------------------
   CHANGE GALLERY IMAGE
------------------------------ */

function changeGallery (name, direction) {
  const gallery = galleries[name]

  gallery.index += direction

  if (gallery.index < 0) {
    gallery.index = gallery.images.length - 1
  }

  if (gallery.index >= gallery.images.length) {
    gallery.index = 0
  }

  updateGallery(name)
}

/* ------------------------------
   GALLERY BUTTON EVENTS
------------------------------ */

document.querySelectorAll('.gallery-arrow').forEach(button => {
  button.addEventListener('click', () => {
    changeGallery(
      button.dataset.gallery,

      Number(button.dataset.direction)
    )
  })
})

/* ------------------------------
   INITIAL GALLERY IMAGES
------------------------------ */

updateGallery('christmas')

updateGallery('lounger')

updateGallery('adventures')

/* ==========================================================
   WANDERING LOUIS 🥰🐾
========================================================== */

/* ------------------------------
   LOUIS ELEMENTS
------------------------------ */

const louisWalker = document.getElementById('louis-walker')

const louisSprite = document.getElementById('louis-sprite')

/* ==========================================================
   CLICK LOUIS TO MEOW 🐱🥰
========================================================== */

const louisMeow = new Audio('Media/louis-meow(2).mp3')

louisMeow.preload = 'auto'

louisMeow.volume = 1

louisWalker.addEventListener('click', event => {
  if (!siteStarted) {
    return
  }

  event.stopPropagation()

  louisMeow.pause()

  louisMeow.currentTime = 0

  louisMeow.play().catch(error => {
    console.log('Louis meow could not play:', error)
  })
})

/* ------------------------------
   SPRITE FRAMES
------------------------------ */

const louisIdleFrames = [
  //  'Media/Sprite/Louis Sprite Frames/Extra.png',
  'Media/Sprite/Louis Sprite Frames/Louis idle 1.png',
  'Media/Sprite/Louis Sprite Frames/Louis idle 2.png',
  'Media/Sprite/Louis Sprite Frames/Louis idle 3.png',
  'Media/Sprite/Louis Sprite Frames/Louis idle 4.png'
]

const louisWalkFrames = [
  'Media/Sprite/Louis Sprite Frames/Louis walk  1.png',
  'Media/Sprite/Louis Sprite Frames/louis walk 2.png',
  'Media/Sprite/Louis Sprite Frames/Louis walk 3.png',
  'Media/Sprite/Louis Sprite Frames/Louis walk 4.png',
  'Media/Sprite/Louis Sprite Frames/Louis walk 5.png',
  'Media/Sprite/Louis Sprite Frames/Louis walk 6.png'
]
/* ------------------------------
   LOUIS SETTINGS
------------------------------ */

const louisSize = 150

const louisEdgePadding = 20

const louisWalkSpeed = 95

const louisGalleryRunSpeed = 230

const louisWalkFrameTime = 125

const louisRunFrameTime = 80

const louisIdleTimes = [450, 550, 1600, 800]

const louisSettleTime = 180
/* ------------------------------
   POSITION
------------------------------ */

let louisX = 40

let louisY = 40

let louisTargetX = 40

let louisTargetY = 40

let louisFacing = 1

/* ------------------------------
   STATE
------------------------------ */

let louisState = 'waiting'

let louisMovementAnimation = null

let louisWalkFrameTimer = null

let louisIdleTimer = null

let louisLastMovementTime = null

let louisStarted = false

/* ------------------------------
   GALLERY AI
------------------------------ */

const louisGalleryCounter = document.getElementById('christmas-counter')

const louisGalleryButtons = [...document.querySelectorAll('.gallery-arrow')]

let louisGalleryVisible = false

let louisPressedGalleryThisVisit = false

let louisChosenGalleryButton = null

/* ------------------------------
   PRELOAD SPRITES
------------------------------ */

function preloadLouisSprites () {
  const frames = [...louisWalkFrames, ...louisIdleFrames]

  frames.forEach(path => {
    const image = new Image()

    image.src = path
  })
}

/* ------------------------------
   HELPER
------------------------------ */

function louisClamp (value, minimum, maximum) {
  return Math.min(
    Math.max(value, minimum),

    maximum
  )
}

/* ------------------------------
   DRAW LOUIS
------------------------------ */

function drawWanderingLouis () {
  louisWalker.style.transform = `translate3d(${louisX}px, ${louisY}px, 0) scaleX(${louisFacing})`
}

/* ------------------------------
   CHANGE SPRITE
------------------------------ */

function showLouisFrame (path) {
  louisSprite.src = path
}

/* ------------------------------
   CANCEL MOVEMENT
------------------------------ */

function cancelLouisMovement () {
  if (louisMovementAnimation) {
    cancelAnimationFrame(louisMovementAnimation)

    louisMovementAnimation = null
  }

  louisLastMovementTime = null
}

/* ------------------------------
   WALK FRAMES
------------------------------ */

function startLouisWalkFrames (frameTime = louisWalkFrameTime) {
  clearInterval(louisWalkFrameTimer)

  let frame = 0

  showLouisFrame(louisWalkFrames[frame])

  louisWalkFrameTimer = setInterval(() => {
    frame++

    if (frame >= louisWalkFrames.length) {
      frame = 0
    }

    showLouisFrame(louisWalkFrames[frame])
  }, frameTime)
}

/* ------------------------------
   STOP WALK FRAMES
------------------------------ */

function stopLouisWalkFrames () {
  clearInterval(louisWalkFrameTimer)

  louisWalkFrameTimer = null
}

/* ------------------------------
   IDLE
------------------------------ */

function startLouisIdleSequence () {
  cancelLouisMovement()

  stopLouisWalkFrames()

  louisState = 'idle'

  louisWalker.classList.add('idle')

  clearTimeout(louisIdleTimer)

  let frame = 0

  function nextIdleFrame () {
    if (louisGalleryVisible && !louisPressedGalleryThisVisit) {
      chooseLouisGalleryButton()

      return
    }

    showLouisFrame(louisIdleFrames[frame])

    const delay = louisIdleTimes[frame]

    frame++

    if (frame >= louisIdleFrames.length) {
      louisIdleTimer = setTimeout(() => {
        if (louisGalleryVisible && !louisPressedGalleryThisVisit) {
          chooseLouisGalleryButton()
        } else {
          chooseLouisDestination()
        }
      }, delay)

      return
    }

    louisIdleTimer = setTimeout(nextIdleFrame, delay)
  }

  nextIdleFrame()
}

/* ------------------------------
   RANDOM WANDERING
------------------------------ */

function chooseLouisDestination () {
  if (louisGalleryVisible && !louisPressedGalleryThisVisit) {
    chooseLouisGalleryButton()

    return
  }

  louisState = 'choosing'

  louisWalker.classList.remove('idle')

  const maxX = Math.max(
    louisEdgePadding,

    window.innerWidth - louisSize - louisEdgePadding
  )

  const maxY = Math.max(
    louisEdgePadding,

    window.innerHeight - louisSize - louisEdgePadding
  )

  const distanceX = -500 + Math.random() * 1000

  const distanceY = -320 + Math.random() * 640

  louisTargetX = louisClamp(
    louisX + distanceX,

    louisEdgePadding,

    maxX
  )

  louisTargetY = louisClamp(
    louisY + distanceY,

    louisEdgePadding,

    maxY
  )

  const minimumWalkDistance = 180

  const walkDx = louisTargetX - louisX

  const walkDy = louisTargetY - louisY

  const walkDistance = Math.sqrt(walkDx * walkDx + walkDy * walkDy)

  if (walkDistance < minimumWalkDistance) {
    chooseLouisDestination()

    return
  }

  louisFacing = louisTargetX < louisX ? -1 : 1

  drawWanderingLouis()

  startLouisWalking()
}

/* ------------------------------
   START NORMAL WALK
------------------------------ */

function startLouisWalking () {
  louisState = 'walking'

  clearTimeout(louisIdleTimer)

  louisWalker.classList.remove('idle')

  startLouisWalkFrames(louisWalkFrameTime)

  cancelLouisMovement()

  louisMovementAnimation = requestAnimationFrame(updateLouisMovement)
}

/* ------------------------------
   NORMAL MOVEMENT
------------------------------ */

function updateLouisMovement (timestamp) {
  if (louisState !== 'walking') {
    return
  }

  if (louisGalleryVisible && !louisPressedGalleryThisVisit) {
    chooseLouisGalleryButton()

    return
  }

  if (louisLastMovementTime === null) {
    louisLastMovementTime = timestamp
  }

  const deltaTime = (timestamp - louisLastMovementTime) / 1000

  louisLastMovementTime = timestamp

  const dx = louisTargetX - louisX

  const dy = louisTargetY - louisY

  const distance = Math.sqrt(dx * dx + dy * dy)

  const step = louisWalkSpeed * deltaTime

  if (distance <= step) {
    louisX = louisTargetX

    louisY = louisTargetY

    drawWanderingLouis()

    finishLouisWalking()

    return
  }

  const directionX = dx / distance

  const directionY = dy / distance

  louisX += directionX * step

  louisY += directionY * step

  drawWanderingLouis()

  louisMovementAnimation = requestAnimationFrame(updateLouisMovement)
}

/* ------------------------------
   FINISH WALK
------------------------------ */

function finishLouisWalking () {
  louisState = 'settling'

  stopLouisWalkFrames()

  showLouisFrame(louisWalkFrames[1])

  setTimeout(() => {
    if (louisGalleryVisible && !louisPressedGalleryThisVisit) {
      chooseLouisGalleryButton()

      return
    }

    showLouisFrame(louisIdleFrames[0])

    setTimeout(() => {
      startLouisIdleSequence()
    }, louisSettleTime)
  }, 100)
}

/* ==========================================================
   GALLERY VISIBILITY
========================================================== */

function isLouisGalleryCounterVisible () {
  if (!louisGalleryCounter || !siteStarted) {
    return false
  }

  const rect = louisGalleryCounter.getBoundingClientRect()

  return rect.top >= 0 && rect.bottom <= window.innerHeight
}

function updateLouisGalleryVisibility () {
  const isVisible = isLouisGalleryCounterVisible()

  if (isVisible && !louisGalleryVisible) {
    louisGalleryVisible = true

    if (louisStarted && !louisPressedGalleryThisVisit) {
      chooseLouisGalleryButton()
    }
  }

  if (!isVisible && louisGalleryVisible) {
    louisGalleryVisible = false

    louisPressedGalleryThisVisit = false

    louisChosenGalleryButton = null
  }
}

window.addEventListener(
  'scroll',

  () => {
    updateLouisGalleryVisibility()
  },

  {
    passive: true
  }
)

/* ==========================================================
   GALLERY INTERACTION
========================================================== */

function chooseLouisGalleryButton () {
  if (!louisGalleryVisible || louisPressedGalleryThisVisit) {
    return
  }

  if (
    louisState === 'running-to-gallery' ||
    louisState === 'pressing-gallery'
  ) {
    return
  }

  const randomIndex = Math.floor(Math.random() * louisGalleryButtons.length)

  louisChosenGalleryButton = louisGalleryButtons[randomIndex]

  runLouisToGalleryButton()
}

function runLouisToGalleryButton () {
  if (
    !louisChosenGalleryButton ||
    !louisGalleryVisible ||
    louisPressedGalleryThisVisit
  ) {
    return
  }

  clearTimeout(louisIdleTimer)

  cancelLouisMovement()

  stopLouisWalkFrames()

  louisState = 'running-to-gallery'

  louisWalker.classList.remove('idle')

  startLouisWalkFrames(louisRunFrameTime)

  updateLouisGalleryTarget()

  louisMovementAnimation = requestAnimationFrame(updateLouisGalleryMovement)
}

function updateLouisGalleryTarget () {
  if (!louisChosenGalleryButton) {
    return
  }

  const rect = louisChosenGalleryButton.getBoundingClientRect()

  const desiredX = rect.left + rect.width / 2 - louisSize / 2

  const desiredY = rect.top - louisSize + 30

  const maxX = Math.max(
    louisEdgePadding,

    window.innerWidth - louisSize - louisEdgePadding
  )

  const maxY = Math.max(
    louisEdgePadding,

    window.innerHeight - louisSize - louisEdgePadding
  )

  louisTargetX = louisClamp(
    desiredX,

    louisEdgePadding,

    maxX
  )

  louisTargetY = louisClamp(
    desiredY,

    louisEdgePadding,

    maxY
  )

  louisFacing = louisTargetX < louisX ? -1 : 1
}

function updateLouisGalleryMovement (timestamp) {
  if (louisState !== 'running-to-gallery') {
    return
  }

  if (!louisGalleryVisible) {
    louisChosenGalleryButton = null

    stopLouisWalkFrames()

    startLouisIdleSequence()

    return
  }

  updateLouisGalleryTarget()

  if (louisLastMovementTime === null) {
    louisLastMovementTime = timestamp
  }

  const deltaTime = (timestamp - louisLastMovementTime) / 1000

  louisLastMovementTime = timestamp

  const dx = louisTargetX - louisX

  const dy = louisTargetY - louisY

  const distance = Math.sqrt(dx * dx + dy * dy)

  const step = louisGalleryRunSpeed * deltaTime

  if (distance <= step) {
    louisX = louisTargetX

    louisY = louisTargetY

    drawWanderingLouis()

    louisPressGalleryButton()

    return
  }

  const directionX = dx / distance

  const directionY = dy / distance

  louisX += directionX * step

  louisY += directionY * step

  drawWanderingLouis()

  louisMovementAnimation = requestAnimationFrame(updateLouisGalleryMovement)
}

function louisPressGalleryButton () {
  if (!louisChosenGalleryButton) {
    return
  }

  louisState = 'pressing-gallery'

  cancelLouisMovement()

  stopLouisWalkFrames()

  louisPressedGalleryThisVisit = true

  const pressedButton = louisChosenGalleryButton

  showLouisFrame(louisIdleFrames[0])

  setTimeout(() => {
    pressedButton.click()

    showLouisFrame(louisIdleFrames[3])

    setTimeout(() => {
      louisChosenGalleryButton = null

      chooseLouisDestination()
    }, 900)
  }, 250)
}

/* ------------------------------
   WINDOW RESIZE
------------------------------ */

window.addEventListener('resize', () => {
  const maxX = Math.max(
    louisEdgePadding,

    window.innerWidth - louisSize - louisEdgePadding
  )

  const maxY = Math.max(
    louisEdgePadding,

    window.innerHeight - louisSize - louisEdgePadding
  )

  louisX = louisClamp(
    louisX,

    louisEdgePadding,

    maxX
  )

  louisY = louisClamp(
    louisY,

    louisEdgePadding,

    maxY
  )

  drawWanderingLouis()

  updateLouisGalleryVisibility()
})

/* ------------------------------
   START LOUIS
------------------------------ */

function startWanderingLouis () {
  if (louisStarted) {
    return
  }

  louisStarted = true

  preloadLouisSprites()

  louisX = 40

  louisY = Math.max(
    40,

    window.innerHeight - louisSize - 50
  )

  drawWanderingLouis()

  showLouisFrame(louisIdleFrames[0])

  setTimeout(() => {
    startLouisIdleSequence()
  }, 600)
}
