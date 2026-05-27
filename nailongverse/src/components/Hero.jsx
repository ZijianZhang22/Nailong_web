import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useRef } from 'react'

function MascotCore() {
  const groupRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.35
  })

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.4}>
      <group ref={groupRef}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1.15, 48, 48]} />
          <meshStandardMaterial color="#ffd84d" roughness={0.35} metalness={0.08} />
        </mesh>
        <mesh position={[-0.48, 0.18, 0.98]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial color="#1d1d1d" />
        </mesh>
        <mesh position={[0.48, 0.18, 0.98]}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial color="#1d1d1d" />
        </mesh>
        <mesh position={[0, -0.22, 1.08]} scale={[1.2, 0.35, 0.2]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial color="#ff7c7c" />
        </mesh>
        <mesh position={[-0.8, 0.9, 0]} rotation={[0, 0, -0.6]}>
          <coneGeometry args={[0.32, 0.9, 32]} />
          <meshStandardMaterial color="#ffe68a" roughness={0.4} />
        </mesh>
        <mesh position={[0.8, 0.9, 0]} rotation={[0, 0, 0.6]}>
          <coneGeometry args={[0.32, 0.9, 32]} />
          <meshStandardMaterial color="#ffe68a" roughness={0.4} />
        </mesh>
      </group>
    </Float>
  )
}

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-glow one" />
      <div className="hero-glow two" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">Welcome to the gallery</p>
        <h1>Nailongverse</h1>
        <p className="hero-subtitle">
          A playful 3D image gallery starter for showing cute, funny, cyber, and meme-style character images.
        </p>
        <div className="hero-actions">
          <a href="#gallery" className="primary-button">Explore Gallery</a>
          <a href="#three" className="secondary-button">View 3D Wall</a>
        </div>
      </motion.div>

      <motion.div
        className="hero-canvas-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.1 }}
      >
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 4, 5]} intensity={2} />
          <pointLight position={[-3, -2, 3]} intensity={1.5} color="#ffcc33" />
          <MascotCore />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </motion.div>
    </section>
  )
}
