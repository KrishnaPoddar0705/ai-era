import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { buildMachine } from './machine'
import { PARTS } from './registry'
import { POSES, SCENE_POSE } from '../anim/poses'
import { getState, setState } from '../anim/store'
import { LAYER_MAP, LAYERS } from '../data/layers'
import { COMPONENT_MAP } from '../data/components'
import type { PartId } from '../data/types'

const MAX_LABELS = 6

export function Scene() {
  const hostRef = useRef<HTMLDivElement>(null)
  const labelWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current!
    const labelWrap = labelWrapRef.current!

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    const canvas = renderer.domElement
    canvas.style.position = 'absolute'
    canvas.style.inset = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.cursor = 'grab'
    host.appendChild(canvas)

    const { root, spin, parts } = buildMachine()
    scene.add(root)

    // ---- lights ----
    const key = new THREE.DirectionalLight(0xffc9a0, 2.1)
    key.position.set(-6, 9, 5)
    scene.add(key)
    const ambient = new THREE.AmbientLight(0x3a3833, 0.7)
    scene.add(ambient)
    const fill = new THREE.DirectionalLight(0x5a6a80, 0.35)
    fill.position.set(5, -4, -6)
    scene.add(fill)
    const rim = new THREE.DirectionalLight(0xffd8b0, 0.5)
    rim.position.set(2, 6, -8)
    scene.add(rim)

    // ---- label DOM pool ----
    const labelEls: HTMLDivElement[] = []
    for (let i = 0; i < MAX_LABELS; i++) {
      const el = document.createElement('div')
      el.className = 'scene-label'
      el.style.cssText =
        'position:absolute;left:0;top:0;pointer-events:none;transform:translate(-9999px,-9999px);white-space:nowrap;font-family:var(--font-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#c9c6bf;opacity:0;transition:opacity .3s;'
      labelWrap.appendChild(el)
      labelEls.push(el)
    }

    // ---- sizing ----
    let W = 1,
      H = 1
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect
      W = Math.max(1, r.width)
      H = Math.max(1, r.height)
      camera.aspect = W / H
      camera.updateProjectionMatrix()
      renderer.setSize(W, H, false)
    })
    ro.observe(host)

    // ---- interaction state ----
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let lastInteract = -9999
    let dragging = false
    let dragMoved = false
    let downX = 0,
      downY = 0
    let px = 0,
      py = 0
    const basePitch = root.rotation.x

    function ndcFromEvent(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    }

    function pickPart(): PartId | null {
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObject(spin, true)
      for (const h of hits) {
        let o: THREE.Object3D | null = h.object
        while (o) {
          if (o.userData.partId) return o.userData.partId as PartId
          o = o.parent
        }
      }
      return null
    }

    function onPointerDown(e: PointerEvent) {
      if (!getState().bootDone) return
      dragging = true
      dragMoved = false
      downX = e.clientX
      downY = e.clientY
      px = e.clientX
      py = e.clientY
      lastInteract = performance.now()
      canvas.style.cursor = 'grabbing'
    }
    function onPointerMove(e: PointerEvent) {
      ndcFromEvent(e)
      if (dragging) {
        const dx = e.clientX - px
        const dy = e.clientY - py
        px = e.clientX
        py = e.clientY
        spin.rotation.y += dx * 0.006
        root.rotation.x = THREE.MathUtils.clamp(
          root.rotation.x + dy * 0.005,
          basePitch - 0.35,
          basePitch + 0.45,
        )
        if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 4) dragMoved = true
        lastInteract = performance.now()
      } else if (getState().bootDone) {
        const hit = pickPart()
        if (hit !== getState().hoveredPart) setState({ hoveredPart: hit })
        canvas.style.cursor = hit ? 'pointer' : 'grab'
      }
    }
    function onPointerUp() {
      dragging = false
      canvas.style.cursor = getState().hoveredPart ? 'pointer' : 'grab'
    }
    function onClick() {
      if (!getState().bootDone || dragMoved) return
      const hit = pickPart()
      if (hit) setState({ selectedPart: hit })
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('click', onClick)

    // ---- reusable vectors for label projection ----
    const v = new THREE.Vector3()
    const explodeVec = new THREE.Vector3()

    // ---- render loop ----
    let raf = 0
    let prev = performance.now()

    function frame() {
      const now = performance.now()
      const dt = (now - prev) / 1000
      prev = now
      const st = getState()

      // auto-rotate after idle
      if (now - lastInteract > 2500 && st.bootDone) spin.rotation.y += dt * 0.1

      // apply part poses
      for (const id in parts) {
        const pid = id as PartId
        const pose = POSES[pid]
        const reg = PARTS[pid]
        const bp = parts[pid]
        explodeVec.set(reg.explode[0], reg.explode[1], reg.explode[2])
        bp.group.position.copy(explodeVec).multiplyScalar(pose.t)
        const baseOp = (1 - 0.86 * pose.dim) * SCENE_POSE.reveal
        const hovered = st.hoveredPart === pid
        const selected = st.selectedPart === pid
        const emissiveHex = hovered || selected ? 0x33200a : 0x000000
        for (const m of bp.materials) {
          m.opacity = baseOp
          m.emissive.setHex(emissiveHex)
        }
        for (const em of bp.edgeMaterials) em.opacity = baseOp * 0.55
      }

      // camera dolly
      const dist = 1 + SCENE_POSE.camDolly * 0.5
      camera.position.set(8.8 * dist, 6.2 * dist, 11.0 * dist)
      camera.lookAt(0, -0.2, 0)

      // key light rise
      key.intensity = 2.1 * SCENE_POSE.keyLight
      ambient.intensity = 0.25 + 0.45 * SCENE_POSE.keyLight
      rim.intensity = 0.5 * SCENE_POSE.keyLight
      fill.intensity = 0.35 * SCENE_POSE.keyLight

      // labels for active layer featured parts
      const layer = LAYER_MAP[LAYERS[Math.min(st.activeLayer, LAYERS.length) - 1].id]
      const featured = layer.partIds.slice(0, MAX_LABELS)
      for (let i = 0; i < MAX_LABELS; i++) {
        const el = labelEls[i]
        const pid = featured[i]
        if (!pid || !st.bootDone || SCENE_POSE.reveal < 0.9) {
          el.style.opacity = '0'
          continue
        }
        const reg = PARTS[pid]
        const bp = parts[pid]
        v.set(reg.labelLocal[0], reg.labelLocal[1], reg.labelLocal[2])
        bp.group.localToWorld(v)
        v.project(camera)
        if (v.z >= 1) {
          el.style.opacity = '0'
          continue
        }
        const sx = (v.x * 0.5 + 0.5) * W
        const sy = (-v.y * 0.5 + 0.5) * H
        const comp = COMPONENT_MAP[pid]
        el.innerHTML = `<b style="color:#ffb000">${comp.index}</b> ${comp.name}`
        el.style.transform = `translate(${sx + 10}px, ${sy - 8}px)`
        el.style.opacity = POSES[pid].dim > 0.4 ? '0.35' : '0.95'
      }

      renderer.render(scene, camera)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    // dev debug hook
    if (import.meta.env.DEV) {
      ;(window as unknown as { __scene?: unknown }).__scene = { POSES, SCENE_POSE, parts }
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('click', onClick)
      renderer.dispose()
      host.removeChild(canvas)
      labelEls.forEach((el) => el.remove())
    }
  }, [])

  return (
    <div ref={hostRef} style={{ position: 'absolute', inset: 0 }}>
      <div ref={labelWrapRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }} />
    </div>
  )
}
