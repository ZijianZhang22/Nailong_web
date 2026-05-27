import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { TextureLoader, DoubleSide } from 'three'
import { useMemo, useRef } from 'react'

function ImagePlane({ image, index, total }) {
  const texture = useLoader(TextureLoader, image.src)
  const angle = (index / total) * Math.PI * 2
  const radius = 4
  const x = Math.sin(angle) * radius
  const z = Math.cos(angle) * radius

  return (
    <mesh position={[x, 0, z]} rotation={[0, angle, 0]}>
      <planeGeometry args={[1.65, 2.2]} />
      <meshBasicMaterial map={texture} side={DoubleSide} transparent />
    </mesh>
  )
}

function RotatingWall({ images }) {
  const groupRef = useRef()
  const total = useMemo(() => images.length, [images])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18
    }
  })

  return (
    <group ref={groupRef}>
      {images.map((image, index) => (
        <ImagePlane key={image.id} image={image} index={index} total={total} />
      ))}
    </group>
  )
}

export default function ThreeDGallery({ images }) {
  return (
    <div id="three" className="three-canvas-shell">
      <Canvas camera={{ position: [0, 1.4, 8], fov: 55 }}>
        <color attach="background" args={["#100914"]} />
        <ambientLight intensity={1.2} />
        <RotatingWall images={images} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
