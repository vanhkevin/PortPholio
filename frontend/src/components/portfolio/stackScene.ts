import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { TONES, applyTone, type Theme, type Tone } from './palette'

// The 3D object of the home page: four glazed slabs, one per layer of a product. The scroll position
// picks a pose and everything eases towards it.

export type SceneName = 'hero' | 'layer0' | 'layer1' | 'layer2' | 'layer3' | 'work0' | 'work1' | 'work2' | 'work3' | 'about' | 'end'

interface Pose {
  // Shares of half the screen.
  x: number
  y: number
  scale: number
  rx: number
  ry: number
  rz: number
  // Space between the layers.
  open: number
  // The project in front.
  work: number
  // 0 = the screen lies on the stack, 1 = it stands and faces the reader.
  face: number
  focus: number
  tone: keyof (typeof TONES)['dark']
}

const NUMBER_KEYS = ['x', 'y', 'scale', 'rx', 'ry', 'rz', 'open', 'work', 'face'] as const

// Each pose changes only what differs from the one before.
const POSES: Array<[SceneName, Partial<Pose>, Partial<Pose>]> = [
  // name, wide screen, changes on a narrow one
  ['hero', { tone: 'base', x: 0.44, y: -0.27, scale: 1, rx: 0.52, ry: -0.62, rz: 0.1, open: 0.1, focus: -1, work: 0, face: 0 }, { x: 0.02, y: 0.02, scale: 0.92 }],
  ['layer0', { tone: 'deep', x: 0.42, y: 0, scale: 0.98, rx: 0.5, ry: -0.5, rz: 0, open: 1, focus: 0 }, { x: 0, y: 0.36, scale: 0.78 }],
  ['layer1', { ry: 0.35, focus: 1 }, {}],
  ['layer2', { ry: -0.3, focus: 2 }, {}],
  ['layer3', { ry: 0.45, focus: 3 }, {}],
  ['work0', { tone: 'base', x: -0.42, y: 0, scale: 1.28, rx: 0, ry: 0.34, focus: -1, face: 1 }, { x: 0, y: 0.34, scale: 0.98, ry: 0.22 }],
  ['work1', { x: 0.42, ry: -0.34, work: 1 }, { x: 0, ry: -0.22 }],
  ['work2', { x: -0.42, ry: 0.34, work: 2 }, { x: 0, ry: 0.22 }],
  ['work3', { x: 0.42, ry: -0.34, work: 3 }, { x: 0, ry: -0.22 }],
  ['about', { tone: 'deep', x: 0.6, y: 0.2, scale: 0.72, rx: 0.42, ry: -3.9, open: 0.02, face: 0 }, { x: 0, y: -2.2, scale: 0.6 }],
  ['end', { tone: 'end', x: 0.42, y: -0.12, scale: 1.02, rx: 0.62, ry: -5.65, rz: -0.1, open: 0.3 }, { x: 0, y: -0.1, scale: 0.88 }],
]

// The red of the client sites (hue 346), a little darker so that a large surface stays calm.
const CRIMSON = '#a62541'

const NARROW = 1024
const WIDTH = 4.6
const DEPTH = 2.875
const THICK = 0.3
const GATE_COLUMNS = 7
const GATE_ROWS = 4
// Openings of the access rules layer that let rows through.
const OPEN_GATES = new Set(['1,1', '1,2', '2,1', '3,0', '3,3', '4,2', '5,1'])

const { lerp, clamp, smoothstep } = THREE.MathUtils

// Reflections: long soft boxes in a dim studio.
function createStudio(renderer: THREE.WebGLRenderer): THREE.Texture {
  const room = new THREE.Scene()
  room.background = new THREE.Color('#211c1d')
  const addBox = (w: number, h: number, position: [number, number, number], color: string, power: number) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
    const box = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material)
    box.position.set(...position)
    box.lookAt(0, 0, 0)
    room.add(box)
  }
  addBox(9, 2.2, [0, 8, 2], '#fffaf8', 6)
  addBox(1.4, 9, [-8, 2, 4], '#f6eeee', 5)
  addBox(1, 8, [8, 1, 3], '#fff1ea', 3.5)
  addBox(12, 1, [0, 3, 9], '#ffffff', 2)
  addBox(10, 5, [0, -7, 0], '#75595e', 1)
  const generator = new THREE.PMREMGenerator(renderer)
  const { texture } = generator.fromScene(room, 0.03)
  generator.dispose()
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) o.geometry.dispose()
  })
  return texture
}

function createObject(images: string[]) {
  const glaze = (color: string, roughness = 0.36) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.9, clearcoatRoughness: 0.1 })
  const ink = glaze('#2b2224')
  const crimson = glaze(CRIMSON)
  const rose = glaze('#b58c8d', 0.45)
  const ivory = glaze('#ffffff', 0.45)
  const metal = new THREE.MeshStandardMaterial({ color: '#d3c4bb', metalness: 1, roughness: 0.32 })
  const slab = new RoundedBoxGeometry(WIDTH, THICK, DEPTH, 5, 0.09)

  const addMesh = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  const body = new THREE.Group()
  const addLayer = () => {
    const layer = new THREE.Group()
    body.add(layer)
    return layer
  }
  const database = addLayer()
  const rules = addLayer()
  const server = addLayer()

  // Database: three tables of rows, a coloured header on each.
  addMesh(database, slab, ink)
  const cells = Array.from({ length: 14 * 9 }, (_, i) => ({ column: i % 14, row: Math.floor(i / 14) })).filter((c) => c.column % 5 !== 4)
  const tiles = new THREE.InstancedMesh(new RoundedBoxGeometry(0.25, 0.07, 0.24, 2, 0.02), ivory, cells.length)
  const place = new THREE.Object3D()
  cells.forEach(({ column, row }, i) => {
    place.position.set((column - 6.5) * 0.3, THICK / 2 + 0.02, (row - 4) * 0.29)
    place.updateMatrix()
    tiles.setMatrixAt(i, place.matrix)
    // Hand-made tiles: no two the same shade.
    const shade = 0.68 + ((i * 37) % 17) / 100
    tiles.setColorAt(i, row === 0 ? new THREE.Color(CRIMSON) : new THREE.Color().setHSL(0.05, 0.16, shade))
  })
  tiles.castShadow = true
  tiles.receiveShadow = true
  database.add(tiles)

  // Access rules: a lattice. Most openings are shut, some let rows through.
  const innerWidth = WIDTH - 0.3
  const innerDepth = DEPTH - 0.3
  const gateWidth = innerWidth / GATE_COLUMNS
  const gateDepth = innerDepth / GATE_ROWS
  const long = new RoundedBoxGeometry(WIDTH, THICK * 0.9, 0.16, 3, 0.05)
  const side = new RoundedBoxGeometry(0.16, THICK * 0.9, DEPTH, 3, 0.05)
  for (const sign of [-1, 1]) {
    addMesh(rules, long, ink, 0, 0, (sign * (DEPTH - 0.16)) / 2)
    addMesh(rules, side, ink, (sign * (WIDTH - 0.16)) / 2)
  }
  const barAcross = new THREE.BoxGeometry(0.05, 0.17, innerDepth)
  const barAlong = new THREE.BoxGeometry(innerWidth, 0.17, 0.05)
  for (let c = 1; c < GATE_COLUMNS; c++) addMesh(rules, barAcross, metal, -innerWidth / 2 + c * gateWidth)
  for (let r = 1; r < GATE_ROWS; r++) addMesh(rules, barAlong, metal, 0, 0, -innerDepth / 2 + r * gateDepth)
  const plate = new RoundedBoxGeometry(gateWidth - 0.07, 0.1, gateDepth - 0.07, 2, 0.03)
  const gates = Array.from({ length: GATE_COLUMNS * GATE_ROWS }, (_, i) => {
    const column = i % GATE_COLUMNS
    const row = Math.floor(i / GATE_COLUMNS)
    const gate = { x: -innerWidth / 2 + (column + 0.5) * gateWidth, z: -innerDepth / 2 + (row + 0.5) * gateDepth, isOpen: OPEN_GATES.has(`${column},${row}`) }
    if (!gate.isOpen) addMesh(rules, plate, rose, gate.x, 0, gate.z)
    return gate
  })

  // Server functions: turning drums.
  addMesh(server, slab, crimson)
  const drumBase = new THREE.CylinderGeometry(0.43, 0.46, 0.13, 48)
  const drumRing = new THREE.TorusGeometry(0.33, 0.028, 12, 48)
  const drumHand = new THREE.BoxGeometry(0.3, 0.04, 0.06)
  const drums = Array.from({ length: 8 }, (_, i) => {
    const drum = new THREE.Group()
    drum.position.set(((i % 4) - 1.5) * 1.08, THICK / 2, (Math.floor(i / 4) - 0.5) * 1.25)
    addMesh(drum, drumBase, ink, 0, 0.05)
    addMesh(drum, drumRing, metal, 0, 0.12).rotation.x = Math.PI / 2
    addMesh(drum, drumHand, metal, 0.16, 0.12)
    server.add(drum)
    return drum
  })

  // Interface: real screens. One lies on the stack, the others wait for their project.
  const loader = new THREE.TextureLoader()
  const screenFace = new THREE.PlaneGeometry(WIDTH - 0.22, (WIDTH - 0.22) * 0.616)
  const screenEdge = new RoundedBoxGeometry(WIDTH + 0.035, 0.05, DEPTH + 0.035, 3, 0.02)
  const screens = images.map((url) => {
    const screen = addLayer()
    addMesh(screen, slab, ink)
    const map = loader.load(url)
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = 8
    // A little under full brightness: white pages would glare next to the quiet background.
    const face = addMesh(screen, screenFace, new THREE.MeshBasicMaterial({ map, color: '#e4dfde', toneMapped: false }), 0, THICK / 2 + 0.004)
    face.rotation.x = -Math.PI / 2
    face.castShadow = false
    addMesh(screen, screenEdge, metal).castShadow = false
    return screen
  })

  // Rows of data that rise through the layers. A shut opening sends them back.
  const beadShape = new THREE.SphereGeometry(0.075, 20, 14)
  const beads = Array.from({ length: 16 }, (_, i) => {
    const choices = gates.filter((g) => g.isOpen === (i % 3 !== 2))
    return { mesh: addMesh(body, beadShape, metal), gate: choices[(i * 5) % choices.length], phase: i / 16 }
  })

  return { body, layers: [database, rules, server], drums, screens, beads }
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return
    o.geometry.dispose()
    const materials: THREE.Material[] = Array.isArray(o.material) ? o.material : [o.material]
    for (const material of materials) {
      if (material instanceof THREE.MeshBasicMaterial) material.map?.dispose()
      material.dispose()
    }
  })
}

export interface StackScene {
  setTheme: (theme: Theme) => void
  destroy: () => void
}

interface StackSceneOptions {
  // The canvas is added here.
  host: HTMLElement
  // Elements with data-scene, in page order.
  sections: HTMLElement[]
  // Screenshots of the projects.
  images: string[]
  theme: Theme
}

export function createStackScene({ host, sections, images, theme: firstTheme }: StackSceneOptions): StackScene {
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.domElement.className = 'block h-full w-full'
  host.append(renderer.domElement)

  const scene = new THREE.Scene()
  const studio = createStudio(renderer)
  scene.environment = studio
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60)
  camera.position.z = 17
  const sun = new THREE.DirectionalLight('#fffaf0', 2)
  sun.position.set(-5, 9, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 })
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.03
  scene.add(sun)

  const { body, layers, drums, screens, beads } = createObject(images)
  const rig = new THREE.Group()
  rig.add(body)
  scene.add(rig)

  let theme = firstTheme
  let isNarrow = false
  let viewWidth = 1
  let viewHeight = 1
  let poses: Pose[] = []
  let stops: number[] = []

  function measure() {
    const width = window.innerWidth
    const height = window.innerHeight
    isNarrow = width < NARROW
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isNarrow ? 1.6 : 1.8))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    viewHeight = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)
    viewWidth = viewHeight * camera.aspect

    const all = new Map<string, Pose>()
    let last = {} as Pose
    for (const [name, wide, narrow] of POSES) {
      last = { ...last, ...wide, ...(isNarrow ? narrow : {}) }
      all.set(name, last)
    }
    poses = sections.flatMap((el) => all.get(el.dataset.scene ?? '') ?? [])
    const top = window.scrollY
    stops = sections.map((el, i) => {
      if (i === 0) return 0
      const box = el.getBoundingClientRect()
      const spare = box.height - height
      // On a phone the text is a sheet at the bottom of its part: the part is open when its end is on screen.
      const stop = box.top + top + (isNarrow && el.dataset.sheet !== undefined ? spare : spare / 2)
      return Math.min(stop, document.documentElement.scrollHeight - height)
    })
  }

  function getTarget() {
    const y = window.scrollY
    let i = 0
    while (i < stops.length - 2 && y > stops[i + 1]) i++
    const share = (y - stops[i]) / (stops[i + 1] - stops[i] || 1)
    // Each pose is held for a while before the next one starts.
    const t = smoothstep(share, 0.2, 0.8)
    const from = poses[i]
    const to = poses[i + 1]
    const near = t < 0.5 ? from : to
    const pose = { ...near }
    for (const key of NUMBER_KEYS) pose[key] = lerp(from[key], to[key], t)
    return { pose, from: from.tone, to: to.tone, t }
  }

  measure()
  const now = { ...getTarget().pose }
  const pulled = [0, 0, 0, 0]
  const background = new THREE.Color(TONES[theme][now.tone].background)
  const wanted = new THREE.Color()
  let shownTone = ''

  function updateTone(target: ReturnType<typeof getTarget>, ease: number) {
    const tones = TONES[theme]
    wanted.set(tones[target.from].background).lerp(new THREE.Color(tones[target.to].background), target.t)
    background.lerp(wanted, ease)
    const tone: Tone = { ...tones[target.pose.tone], background: `#${background.getHexString()}` }
    const id = `${tone.background}${tone.foreground}`
    if (id === shownTone) return
    shownTone = id
    applyTone(tone)
  }

  // The mouse tilts the object; dragging the first screen turns it.
  const pointer = { x: 0, y: 0 }
  const tilt = { x: 0, y: 0 }
  let dragX: number | null = null
  let turn = 0
  let turnSpeed = 0
  const handleMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    if (dragX === null) return
    turnSpeed = (e.clientX - dragX) * 0.006
    turn += turnSpeed
    dragX = e.clientX
  }
  const handleDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || (e.target instanceof Element && e.target.closest('a, button, p, h1'))) return
    dragX = e.clientX
    e.preventDefault()
  }
  const handleUp = () => {
    dragX = null
  }

  function poseObject(time: number, ease: number, focus: number) {
    const { face } = now
    const fit = isNarrow ? Math.min(viewWidth / 5.7, 0.98) : Math.min(viewWidth / 13.6, 1.12)
    // After the last stop the object scrolls away with its text, so it never covers the links above the footer.
    const past = Math.max(0, window.scrollY - stops[stops.length - 1]) / window.innerHeight
    rig.position.set((now.x * viewWidth) / 2, (now.y / 2 + past) * viewHeight + Math.sin(time * 0.8) * 0.06, 0)
    rig.scale.setScalar(now.scale * fit)
    rig.rotation.set(now.rx + tilt.y * 0.09, now.ry + tilt.x * 0.16, now.rz)
    body.rotation.y = (turn + Math.sin(time * 0.35) * 0.12) * (1 - face)

    const gap = 0.42 + now.open * 0.85
    const drop = smoothstep(face, 0, 0.72) * 9
    pulled.forEach((value, i) => {
      pulled[i] = lerp(value, focus === i ? 1 : 0, ease)
    })
    layers.forEach((layer, i) => {
      layer.position.set(pulled[i] * (isNarrow ? 0.25 : -0.55), (i - 1.5) * gap - drop, pulled[i] * 1.05)
      layer.visible = face < 0.98
    })

    // The projects sit on a tall wheel that turns with the scroll. The screen on the stack is the first
    // project before that part of the page and the last one after it.
    const stand = smoothstep(face, 0, 1)
    const home = now.work > 1.5 ? screens.length - 1 : 0
    screens.forEach((screen, i) => {
      const away = i - now.work
      const raised = i === home ? stand : 1
      screen.visible = i === home || (face > 0.02 && Math.abs(away) < 1.6)
      screen.position.set(
        lerp(pulled[3] * (isNarrow ? 0.1 : -0.3), 0, raised),
        lerp(1.5 * gap + pulled[3] * 0.2, -away * (isNarrow ? 8.4 : 5.5), raised),
        lerp(pulled[3] * 0.75, -Math.abs(away) * 2.2, raised)
      )
      screen.rotation.x = lerp(0, Math.PI / 2 - away * 0.7, raised)
    })
    drums.forEach((drum, i) => {
      drum.rotation.y = time * (i % 2 ? 0.9 : -0.6) + i
    })

    const flow = isCalm ? 0 : clamp((now.open - 0.45) * 2.2, 0, 1) * clamp(1 - face * 4, 0, 1)
    const floor = -1.5 * gap + 0.2
    const wall = -0.5 * gap - 0.16
    for (const { mesh, gate, phase } of beads) {
      mesh.visible = flow > 0.02
      if (!mesh.visible) continue
      const t = (time * 0.16 + phase) % 1
      const y = gate.isOpen ? lerp(floor, 1.5 * gap - 0.2, t) : floor + (wall - floor) * Math.sin(Math.min(t * 1.6, 1) * Math.PI)
      // Rows follow the layer that is pulled out.
      const near = layers[Math.round(clamp(y / gap + 1.5, 0, 2))].position
      mesh.position.set(gate.x + near.x, y, gate.z + near.z)
      mesh.scale.setScalar(flow * Math.min(1, Math.sin(t * Math.PI) * 5))
    }
  }

  let before = performance.now()
  let time = 0
  renderer.setAnimationLoop((at: number) => {
    const seconds = clamp((at - before) / 1000, 0, 0.05)
    before = at
    if (!isCalm) time += seconds
    const ease = isCalm ? 1 : 1 - Math.exp(-seconds * 6)
    const target = getTarget()
    for (const key of NUMBER_KEYS) now[key] = lerp(now[key], target.pose[key], ease)
    tilt.x = lerp(tilt.x, isCalm ? 0 : pointer.x, ease * 0.5)
    tilt.y = lerp(tilt.y, isCalm ? 0 : pointer.y, ease * 0.5)
    if (dragX === null) {
      turnSpeed *= 0.94
      turn += turnSpeed
      // Comes to rest facing the front again.
      if (Math.abs(turnSpeed) < 0.002) turn = lerp(turn, Math.round(turn / (Math.PI * 2)) * Math.PI * 2, ease * 0.25)
    }
    updateTone(target, ease)
    poseObject(time, ease, target.pose.focus)
    renderer.render(scene, camera)
  })

  const resize = new ResizeObserver(measure)
  resize.observe(document.body)
  window.addEventListener('resize', measure)
  window.addEventListener('pointermove', handleMove)
  window.addEventListener('pointerup', handleUp)
  sections[0].addEventListener('pointerdown', handleDown)

  return {
    setTheme: (next) => {
      theme = next
    },
    destroy: () => {
      renderer.setAnimationLoop(null)
      resize.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      sections[0].removeEventListener('pointerdown', handleDown)
      disposeObject(scene)
      studio.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    },
  }
}
