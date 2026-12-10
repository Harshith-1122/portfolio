import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Html, Stars } from '@react-three/drei'
const techs = ['Python', 'React', 'Flask', 'MySQL', 'JS', 'HTML5', 'CSS3']
function Scene() {
  const g = useRef(), ring = useRef()
  useFrame(({ pointer, clock }, dt) => {
    g.current.rotation.y += (pointer.x * 0.8 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-pointer.y * 0.5 - g.current.rotation.x) * 0.05
    ring.current.rotation.z += dt * 0.3
  })
  return (
    <>
      <ambientLight intensity={0.6} /><pointLight position={[5, 5, 5]} intensity={40} color="#38bdf8" /><pointLight position={[-5, -3, 3]} intensity={30} color="#8b5cf6" />
      <Stars radius={30} depth={30} count={900} factor={2} fade speed={0.5} />
      <group ref={g}>
        <Float speed={2} floatIntensity={1}>
          <mesh><icosahedronGeometry args={[1.25, 4]} /><MeshDistortMaterial color="#312e81" emissive="#4f46e5" emissiveIntensity={0.35} distort={0.35} speed={2} roughness={0.2} metalness={0.8} /></mesh>
          <mesh scale={1.35}><icosahedronGeometry args={[1.25, 1]} /><meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.25} /></mesh>
        </Float>
        <mesh ref={ring} rotation={[1.2, 0, 0]}><torusGeometry args={[2.1, 0.015, 8, 120]} /><meshBasicMaterial color="#a78bfa" /></mesh>
        {techs.map((t, i) => {
          const a = (i / techs.length) * Math.PI * 2
          return (
            <Float key={t} speed={1.5 + i * 0.2} floatIntensity={1.5}>
              <Html position={[Math.cos(a) * 2.5, Math.sin(a * 1.3) * 1.4, Math.sin(a) * 1.2]} center distanceFactor={9}>
                <span className="glass whitespace-nowrap rounded-full px-3 py-1 font-display text-xs text-cyan-200 select-none">{t}</span>
              </Html>
            </Float>
          )
        })}
      </group>
    </>
  )
}
export default function Hero3D() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: false, powerPreference: 'high-performance' }}><Scene /></Canvas>
}
