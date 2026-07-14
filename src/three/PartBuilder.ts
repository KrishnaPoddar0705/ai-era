import * as THREE from 'three'

// 4-band cel ramp: deep shadow, body, lit, hot rim. Mids kept low, but lifted
// enough that the object reads against the near-black stage.
function makeCelRamp(): THREE.DataTexture {
  const data = new Uint8Array([34, 104, 176, 255])
  const grad = new THREE.DataTexture(data, 4, 1, THREE.RedFormat)
  grad.minFilter = grad.magFilter = THREE.NearestFilter
  grad.needsUpdate = true
  return grad
}

export const CEL_RAMP = makeCelRamp()

export type Tone = 'body' | 'dark' | 'bright' | 'inner' | 'accent' | 'gold'

const TONE_COLORS: Record<Tone, number> = {
  body: 0x54554f,
  dark: 0x3b3c37,
  bright: 0x6a6b63,
  inner: 0x202120,
  accent: 0x8a6a34,
  gold: 0x9a7c38,
}

const EDGE_MAT_TEMPLATE = { color: 0x0c0c0a, transparent: true, opacity: 0.85 }

export class PartBuilder {
  group = new THREE.Group()
  materials: THREE.MeshToonMaterial[] = []
  edgeMaterials: THREE.LineBasicMaterial[] = []
  private cache = new Map<Tone, THREE.MeshToonMaterial>()
  partId: string

  constructor(partId: string) {
    this.partId = partId
    this.group.userData.partId = partId
  }

  mat(tone: Tone): THREE.MeshToonMaterial {
    let m = this.cache.get(tone)
    if (!m) {
      m = new THREE.MeshToonMaterial({
        color: TONE_COLORS[tone],
        gradientMap: CEL_RAMP,
        transparent: true,
      })
      this.cache.set(tone, m)
      this.materials.push(m)
    }
    return m
  }

  add(
    geo: THREE.BufferGeometry,
    tone: Tone,
    pos: [number, number, number],
    rot?: [number, number, number],
    edges = false,
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(geo, this.mat(tone))
    mesh.position.set(pos[0], pos[1], pos[2])
    if (rot) mesh.rotation.set(rot[0], rot[1], rot[2])
    mesh.userData.partId = this.partId
    this.group.add(mesh)
    if (edges) {
      const eg = new THREE.EdgesGeometry(geo, 24)
      const em = new THREE.LineBasicMaterial({ ...EDGE_MAT_TEMPLATE })
      this.edgeMaterials.push(em)
      const lines = new THREE.LineSegments(eg, em)
      lines.position.copy(mesh.position)
      lines.rotation.copy(mesh.rotation)
      lines.userData.partId = this.partId
      this.group.add(lines)
    }
    return mesh
  }

  // signature greeble: N small boxes around a radius, each facing outward
  knurlRing(
    radius: number,
    count: number,
    y: number,
    boxSize: [number, number, number],
    tone: Tone = 'dark',
  ) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const x = Math.cos(a) * radius
      const z = Math.sin(a) * radius
      this.add(
        new THREE.BoxGeometry(...boxSize),
        tone,
        [x, y, z],
        [0, -a, 0],
      )
    }
  }

  boltCircle(radius: number, count: number, y: number, r = 0.05, tone: Tone = 'inner') {
    const geo = new THREE.CylinderGeometry(r, r, 0.08, 8)
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      this.add(geo, tone, [Math.cos(a) * radius, y, Math.sin(a) * radius])
    }
  }
}
