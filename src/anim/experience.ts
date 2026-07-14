import {
  animate,
  createTimeline,
  createScope,
  onScroll,
  stagger,
  utils,
  engine,
  type Timeline,
  type Scope,
  type ScrollObserver,
} from 'animejs'
import { POSES, SCENE_POSE, resetPosesForBoot } from './poses'
import { setState, getState } from './store'
import { LAYERS } from '../data/layers'
import { PART_IDS } from '../three/registry'

// time never stops accruing when the tab is hidden -> everything settles on return
engine.pauseOnDocumentHidden = false

const N = LAYERS.length
const HERO = 900
const SEG = 900
const DURATION = HERO + N * SEG

const layerTime = (i: number) => HERO + (i - 1) * SEG
const poseTime = (i: number) => layerTime(i) + SEG * 0.72

interface Ctrl {
  tl: Timeline | null
  scrollObs: ScrollObserver | null
  proxy: { t: number }
}

const ctrl: Ctrl = { tl: null, scrollObs: null, proxy: { t: 0 } }

function deriveActive(currentTime: number) {
  let active = 1
  for (let i = 1; i <= N; i++) {
    if (currentTime >= layerTime(i) + SEG * 0.25) active = i
  }
  if (active !== getState().activeLayer) setState({ activeLayer: active })
}

function buildMaster() {
  const tl = createTimeline({
    autoplay: false,
    defaults: { ease: 'inOutQuad', composition: 'none' },
    onUpdate: (self) => deriveActive(self.currentTime),
  })

  // hero copy fade over the first segment
  tl.add(
    '.hero-copy',
    { opacity: [1, 0], translateY: [0, -40], duration: HERO * 0.8, ease: 'inExpo' },
    0,
  )

  for (let i = 1; i <= N; i++) {
    const t = layerTime(i)
    const layer = LAYERS[i - 1]
    const isLast = i === N
    for (const pid of PART_IDS) {
      const featured = layer.partIds.includes(pid)
      const targetT = isLast ? 0 : featured ? 1 : 0
      const targetDim = isLast ? 0 : featured ? 0 : 1
      tl.add(
        POSES[pid],
        { t: targetT, dim: targetDim, duration: SEG * 0.72, ease: 'inOutExpo' },
        t,
      )
    }
  }

  ctrl.tl = tl
  return tl
}

function startScrollDriver() {
  if (!ctrl.tl) return
  ctrl.scrollObs = onScroll({
    target: '.narrative-track',
    enter: 'top top',
    leave: 'bottom bottom',
    sync: 0.35,
  }).link(ctrl.tl)
}

function settle() {
  for (const pid of PART_IDS) {
    POSES[pid].t = 0
    POSES[pid].dim = 0
  }
  SCENE_POSE.reveal = 1
  SCENE_POSE.keyLight = 1
  SCENE_POSE.camDolly = 0
}

function runBoot(scope: Scope) {
  resetPosesForBoot()
  const bt = createTimeline({
    autoplay: false,
    onComplete: () => {
      setState({ bootDone: true })
      document.body.classList.remove('no-scroll')
      // build master AFTER boot, deferred out of the engine tick (bug #2)
      setTimeout(() => {
        scope.add(() => {
          buildMaster()
          startScrollDriver()
        })
      }, 0)
    },
  })

  bt.add('.boot-rule', { scaleX: [0, 1], duration: 600, delay: stagger(70), ease: 'inOutExpo' }, 0)
  bt.add('.wordmark-char', { opacity: [0, 1], duration: 30, delay: stagger(38) }, 350)
  bt.add(
    SCENE_POSE,
    { reveal: [0, 1], keyLight: [0, 1], camDolly: [1, 0], duration: 1500, ease: 'outExpo' },
    650,
  )
  bt.add(
    Object.values(POSES),
    { t: 0, dim: 0, duration: 1300, delay: stagger(80), ease: 'outExpo' },
    850,
  )
  bt.add('.rail-item', { opacity: [0, 1], translateX: [-18, 0], duration: 520, delay: stagger(55) }, 1500)
  bt.add('.hud-fade', { opacity: [0, 1], duration: 700, delay: stagger(60) }, 1700)
  bt.add('.scroll-hint', { opacity: [0, 1], translateY: [10, 0], duration: 650 }, 2200)

  bt.play()
}

let activeToken: object | null = null

export function initExperience(root: HTMLElement): () => void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const token = {}
  activeToken = token
  document.body.classList.add('no-scroll')

  const scope = createScope({ root }).add((self) => {
    if (prefersReduced) {
      settle()
      setState({ bootDone: true })
      document.body.classList.remove('no-scroll')
      buildMaster()
      startScrollDriver()
      return
    }
    const run = () => {
      // only the latest init's boot may run (StrictMode double-mount guard)
      if (activeToken !== token) return
      runBoot(self as unknown as Scope)
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run)
    } else {
      run()
    }
  })

  return () => {
    if (activeToken === token) activeToken = null
    ctrl.scrollObs?.revert()
    ctrl.tl?.revert()
    ctrl.tl = null
    ctrl.scrollObs = null
    scope.revert()
    document.body.classList.remove('no-scroll')
  }
}

// ---- public controls used by React UI ----

export function goToLayer(i: number) {
  const st = getState()
  setState({ activeLayer: i }) // optimistic
  if (!ctrl.tl) return
  if (st.mode === 'dock') {
    utils.remove(ctrl.proxy)
    animate(ctrl.proxy, {
      t: poseTime(i),
      duration: 1100,
      ease: 'inOutExpo',
      onUpdate: () => ctrl.tl!.seek(ctrl.proxy.t, true),
    })
  } else {
    const scroller = document.scrollingElement as HTMLElement
    const scrollable = document.documentElement.scrollHeight - window.innerHeight
    const target = (poseTime(i) / DURATION) * scrollable
    utils.remove(scroller)
    animate(scroller, { scrollTop: target, duration: 1100, ease: 'inOutExpo' })
  }
}

export function setMode(mode: 'scroll' | 'dock') {
  const st = getState()
  if (st.mode === mode || !ctrl.tl) return
  const scrollable = document.documentElement.scrollHeight - window.innerHeight

  if (mode === 'dock') {
    ctrl.scrollObs?.revert()
    ctrl.scrollObs = null
    window.scrollTo(0, 0)
    document.body.classList.add('no-scroll')
    ctrl.proxy.t = ctrl.tl.currentTime
    setState({ mode: 'dock' })
  } else {
    // undock: restore scroll position BEFORE recreating the observer
    document.body.classList.remove('no-scroll')
    const y = (ctrl.tl.currentTime / DURATION) * scrollable
    window.scrollTo(0, y)
    startScrollDriver()
    setState({ mode: 'scroll' })
  }
}

export function getNarrativeTrackHeight() {
  return N + 1
}
