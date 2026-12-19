import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const THEMES = {
  light: { background: '#ececea', slab: '#f6f6f4', column: '#c9c9c6', glass: '#7f99ad', grid: '#c4c4c0', shadow: 0.14 },
  dark: { background: '#1b1b1b', slab: '#e4e4e1', column: '#8d8d8a', glass: '#4d6c84', grid: '#343434', shadow: 0.45 },
}

const FLOOR_H = 0.36
const SLAB_T = 0.07
const SIZE = 2.4
const COL_INSET = SIZE / 2 - 0.16
const GLASS_LAG = 7
const INTRO_SHARE = 0.72

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * Twisting tower that builds itself floor by floor.
 * Intro builds ~70% of the tower; scrolling the page finishes construction and glazing.
 */
export function createTowerBackground(container, options = {}) {
  const o = {
    floors: 44,
    twist: 0.045,
    theme: 'light',
    offsetX: 1.6,
    introDuration: 4.5,
    crane: true,
    scrollDriven: true,
    spinSpeed: 0.035,
    scrollTarget: window,
    onProgress: null,
    ...options,
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let palette = { ...(THEMES[o.theme] ?? THEMES.light), ...o.colors }
  const N = o.floors

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.outputColorSpace = THREE.SRGBColorSpace
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, { display: 'block', width: '100%', height: '100%' })
  container.appendChild(canvas)

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(palette.background, 20, 46)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTexture
  scene.environmentIntensity = 0.55

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120)

  const hemi = new THREE.HemisphereLight(0xffffff, 0x8a8a88, 0.7)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight(0xffffff, 2.4)
  sun.position.set(7, 16, 9)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 60 })
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.02
  scene.add(sun, sun.target)

  const tower = new THREE.Group()
  scene.add(tower)
  sun.target = tower

  const slabMat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0 })
  const colMat = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.1 })
  const glassMat = new THREE.MeshPhysicalMaterial({
    roughness: 0.06,
    metalness: 0.2,
    transparent: true,
    opacity: 0.55,
    envMapIntensity: 1.4,
    clearcoat: 1,
  })

  const slabGeo = new RoundedBoxGeometry(SIZE, SLAB_T, SIZE, 3, 0.035)
  const storeyH = FLOOR_H - SLAB_T
  const colGeo = new THREE.BoxGeometry(0.08, storeyH, 0.08)
  const glassGeo = new THREE.BoxGeometry(SIZE - 0.42, storeyH, SIZE - 0.42)

  const slabs = new THREE.InstancedMesh(slabGeo, slabMat, N)
  const columns = new THREE.InstancedMesh(colGeo, colMat, N * 4)
  const glass = new THREE.InstancedMesh(glassGeo, glassMat, N)
  slabs.castShadow = slabs.receiveShadow = true
  columns.castShadow = true
  glass.receiveShadow = true
  for (const m of [slabs, columns, glass]) {
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    m.frustumCulled = false
    tower.add(m)
  }

  const crane = new THREE.Group()
  const craneMat = colMat
  const craneParts = []
  const addPart = (geo, x, y, z, parent = crane) => {
    const mesh = new THREE.Mesh(geo, craneMat)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    parent.add(mesh)
    craneParts.push(geo)
    return mesh
  }
  const MAST_H = 2.6
  addPart(new THREE.BoxGeometry(0.16, MAST_H, 0.16), 0, MAST_H / 2, 0)
  const slew = new THREE.Group()
  slew.position.y = MAST_H
  crane.add(slew)
  addPart(new THREE.BoxGeometry(4.2, 0.09, 0.12), 1.5, 0, 0, slew)
  addPart(new THREE.BoxGeometry(0.06, 0.55, 0.06), 0, 0.3, 0, slew)
  addPart(new THREE.BoxGeometry(0.34, 0.24, 0.28), -0.45, -0.12, 0, slew)
  const cable = addPart(new THREE.BoxGeometry(0.012, 1, 0.012), 2.6, -0.5, 0, slew)
  const hook = addPart(new THREE.BoxGeometry(0.1, 0.08, 0.1), 2.6, -1, 0, slew)
  crane.visible = o.crane
  tower.add(crane)

  const groundMat = new THREE.ShadowMaterial({ transparent: true })
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)
  const grid = new THREE.GridHelper(60, 60)
  grid.material.transparent = true
  grid.material.opacity = 0.6
  grid.position.y = 0.002
  scene.add(grid)

  function applyPalette() {
    renderer.setClearColor(palette.background)
    scene.fog.color.set(palette.background)
    slabMat.color.set(palette.slab)
    colMat.color.set(palette.column)
    glassMat.color.set(palette.glass)
    groundMat.opacity = palette.shadow
    grid.material.color.set(palette.grid)
  }
  applyPalette()

  const dummy = new THREE.Object3D()
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0)
  const corners = [
    [COL_INSET, COL_INSET],
    [-COL_INSET, COL_INSET],
    [COL_INSET, -COL_INSET],
    [-COL_INSET, -COL_INSET],
  ]

  const state = {
    start: performance.now(),
    scroll: 0,
    scrollSmooth: 0,
    mouseX: 0,
    mouseY: 0,
    mouseSmoothX: 0,
    mouseSmoothY: 0,
    lastLevel: -1,
    running: true,
    visible: true,
    raf: 0,
  }

  function readScroll() {
    const t = o.scrollTarget
    const max = t === window
      ? document.documentElement.scrollHeight - window.innerHeight
      : t.scrollHeight - t.clientHeight
    const y = t === window ? window.scrollY : t.scrollTop
    state.scroll = max > 0 ? clamp01(y / max) : 0
  }

  function onPointer(e) {
    state.mouseX = (e.clientX / window.innerWidth) * 2 - 1
    state.mouseY = (e.clientY / window.innerHeight) * 2 - 1
  }

  function resize() {
    const w = container.clientWidth || window.innerWidth
    const h = container.clientHeight || window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  function update(now) {
    const time = (now - state.start) / 1000
    const dt = Math.min(0.1, (now - (state.last ?? now)) / 1000)
    state.last = now
    const kScroll = 1 - Math.exp(-dt * 5)
    const kMouse = 1 - Math.exp(-dt * 3)
    if (!o.scrollDriven) state.scroll = 0
    state.scrollSmooth += (state.scroll - state.scrollSmooth) * kScroll
    if (Math.abs(state.scroll - state.scrollSmooth) < 0.0005) state.scrollSmooth = state.scroll
    state.mouseSmoothX += (state.mouseX - state.mouseSmoothX) * kMouse
    state.mouseSmoothY += (state.mouseY - state.mouseSmoothY) * kMouse

    const intro = reduceMotion ? 1 : easeOut(clamp01(time / o.introDuration))
    const progress = reduceMotion ? 1 : o.scrollDriven ? intro * INTRO_SHARE + state.scrollSmooth * (1 - INTRO_SHARE) : intro
    const built = progress * N
    const twist = o.twist * (1 + (reduceMotion ? 0 : 0.12 * Math.sin(time * 0.35)))

    for (let i = 0; i < N; i++) {
      const t = easeOut(clamp01(built - i))
      const angle = i * twist
      if (t <= 0.001) {
        slabs.setMatrixAt(i, hidden)
        glass.setMatrixAt(i, hidden)
        for (let c = 0; c < 4; c++) columns.setMatrixAt(i * 4 + c, hidden)
        continue
      }
      const drop = (1 - t) * 1.8
      const base = i * FLOOR_H + drop

      dummy.position.set(0, base + FLOOR_H - SLAB_T / 2, 0)
      dummy.rotation.set(0, angle, 0)
      const spread = 0.9 + 0.1 * t
      dummy.scale.set(spread, 1, spread)
      dummy.updateMatrix()
      slabs.setMatrixAt(i, dummy.matrix)

      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      for (let c = 0; c < 4; c++) {
        const [cx, cz] = corners[c]
        dummy.position.set(cx * cos + cz * sin, base + (storeyH * t) / 2, -cx * sin + cz * cos)
        dummy.scale.set(1, Math.max(t, 0.001), 1)
        dummy.updateMatrix()
        columns.setMatrixAt(i * 4 + c, dummy.matrix)
      }

      const g = easeOut(clamp01(built - i - GLASS_LAG))
      if (g <= 0.001) {
        glass.setMatrixAt(i, hidden)
      } else {
        dummy.position.set(0, base + storeyH / 2, 0)
        dummy.scale.set(1, g, 1)
        dummy.updateMatrix()
        glass.setMatrixAt(i, dummy.matrix)
      }
    }
    slabs.instanceMatrix.needsUpdate = true
    columns.instanceMatrix.needsUpdate = true
    glass.instanceMatrix.needsUpdate = true

    const topY = Math.max(built, 1) * FLOOR_H
    crane.position.y = topY - 0.2
    crane.rotation.y = built * twist
    slew.rotation.y = reduceMotion ? 0.6 : time * 0.22
    const hookDrop = 0.6 + 0.5 * (0.5 + 0.5 * Math.sin(time * 0.6))
    cable.scale.y = hookDrop
    cable.position.y = -hookDrop / 2
    hook.position.y = -hookDrop - 0.04
    crane.visible = o.crane && progress < 0.999

    tower.rotation.y = (reduceMotion ? 0 : time * o.spinSpeed) + state.scrollSmooth * Math.PI * 0.9

    const narrow = camera.aspect < 1
    const dist = narrow ? 40 : 21
    // On narrow screens keep the whole tower inside the frame: shift toward the offset side, but
    // stop where its outer edge (slab corners reach ~3.4 units from centre as it turns) meets the
    // viewport edge.
    const halfWidth = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect
    tower.position.x = narrow
      ? Math.sign(o.offsetX) * Math.max(0, Math.min(Math.abs(o.offsetX), halfWidth - 3.4))
      : o.offsetX * Math.min(1.6, Math.max(1, 1.8 / camera.aspect))
    const camY = 2.4 + state.scrollSmooth * 7
    camera.position.set(state.mouseSmoothX * 1.2, camY - state.mouseSmoothY * 0.6, dist)
    camera.lookAt(0, camY + 3.6, 0)

    const level = Math.min(N, Math.floor(built + 0.02))
    if (o.onProgress && level !== state.lastLevel) {
      state.lastLevel = level
      o.onProgress({ level, floors: N, progress })
    }

    renderer.render(scene, camera)
  }

  function loop(now) {
    state.raf = requestAnimationFrame(loop)
    if (!state.visible || document.hidden) return
    update(now)
  }

  const ro = new ResizeObserver(resize)
  ro.observe(container)
  const io = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting
  })
  io.observe(container)
  const scrollEl = o.scrollTarget
  scrollEl.addEventListener('scroll', readScroll, { passive: true })
  window.addEventListener('pointermove', onPointer, { passive: true })

  resize()
  readScroll()
  state.raf = requestAnimationFrame(loop)

  return {
    setTheme(theme, colors) {
      palette = { ...(THEMES[theme] ?? THEMES.light), ...colors }
      applyPalette()
    },
    destroy() {
      cancelAnimationFrame(state.raf)
      ro.disconnect()
      io.disconnect()
      scrollEl.removeEventListener('scroll', readScroll)
      window.removeEventListener('pointermove', onPointer)
      for (const geo of [slabGeo, colGeo, glassGeo, ground.geometry, ...craneParts]) geo.dispose()
      for (const mat of [slabMat, colMat, glassMat, groundMat, grid.material]) mat.dispose()
      grid.geometry.dispose()
      envTexture.dispose()
      pmrem.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
