"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, Sky, Text3D, Center, Html } from "@react-three/drei"
import { useRef, useState, useEffect, useMemo, Suspense } from "react"
import * as THREE from "three"

// Evening sky gradient colors
const EVENING_COLORS = {
  top: "#1a0a2e",
  middle: "#ff6b6b",
  bottom: "#ffd93d",
}

// Shop/Building types
const BUILDING_TYPES = [
  { name: "Hospital", color: "#ffffff", accent: "#ff4444", icon: "+" },
  { name: "Bakery", color: "#ffd4a3", accent: "#8b4513", icon: "B" },
  { name: "Mall", color: "#e8e8e8", accent: "#4169e1", icon: "M" },
  { name: "General Store", color: "#90ee90", accent: "#228b22", icon: "G" },
  { name: "Medical", color: "#b0e0e6", accent: "#ff0000", icon: "+" },
  { name: "Vada Pav", color: "#ff8c00", accent: "#8b0000", icon: "V" },
  { name: "Chai Tapri", color: "#deb887", accent: "#654321", icon: "C" },
  { name: "Fashion Store", color: "#ff69b4", accent: "#c71585", icon: "F" },
  { name: "Garden", color: "#228b22", accent: "#006400", icon: "~" },
  { name: "Turf", color: "#32cd32", accent: "#008000", icon: "T" },
  { name: "Skyscraper", color: "#708090", accent: "#4682b4", icon: "" },
]

// Autorickshaw Component
function Autorickshaw({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null)
  const wheelRefs = useRef<THREE.Mesh[]>([])

  const timeRef = useRef(0)
  
  useFrame((_, delta) => {
    timeRef.current += delta
    if (groupRef.current) {
      // Subtle bobbing motion
      groupRef.current.position.y = position[1] + Math.sin(timeRef.current * 3) * 0.02
      groupRef.current.rotation.z = Math.sin(timeRef.current * 2) * 0.01
    }
    // Rotate wheels
    wheelRefs.current.forEach((wheel) => {
      if (wheel) wheel.rotation.x += 0.3
    })
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Main body */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.2, 0.8, 2]} />
        <meshStandardMaterial color="#ffd700" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 0.9, -0.2]}>
        <boxGeometry args={[1.3, 0.15, 1.8]} />
        <meshStandardMaterial color="#228b22" metalness={0.2} roughness={0.5} />
      </mesh>

      {/* Front hood */}
      <mesh position={[0, 0.3, 1.2]}>
        <boxGeometry args={[0.8, 0.5, 0.6]} />
        <meshStandardMaterial color="#ffd700" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Headlight */}
      <mesh position={[0, 0.4, 1.5]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffff00" emissiveIntensity={2} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 0.6, 0.8]} rotation={[-0.3, 0, 0]}>
        <planeGeometry args={[1, 0.5]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.6} metalness={0.8} />
      </mesh>

      {/* Driver seat area */}
      <mesh position={[0, 0.3, 0.4]}>
        <boxGeometry args={[0.9, 0.3, 0.5]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>

      {/* Passenger area back */}
      <mesh position={[0, 0.3, -0.5]}>
        <boxGeometry args={[1, 0.4, 0.8]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>

      {/* Front wheel */}
      <mesh
        ref={(el) => {
          if (el) wheelRefs.current[0] = el
        }}
        position={[0, 0, 1]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.2, 0.2, 0.15, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Rear wheels */}
      <mesh
        ref={(el) => {
          if (el) wheelRefs.current[1] = el
        }}
        position={[-0.55, 0, -0.6]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.2, 0.2, 0.15, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh
        ref={(el) => {
          if (el) wheelRefs.current[2] = el
        }}
        position={[0.55, 0, -0.6]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.2, 0.2, 0.15, 16]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Decorative elements */}
      <mesh position={[0, 1, -0.2]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

// Dog Component
function Dog({ initialPosition, side }: { initialPosition: number; side: "left" | "right" }) {
  const groupRef = useRef<THREE.Group>(null)
  const legsRef = useRef<THREE.Mesh[]>([])
  const [zPos, setZPos] = useState(initialPosition)
  const timeRef = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    // Move dog forward
    setZPos((prev) => {
      const newZ = prev - delta * 8
      return newZ < -50 ? 100 + Math.random() * 50 : newZ
    })

    // Animate legs
    legsRef.current.forEach((leg, i) => {
      if (leg) {
        leg.rotation.x = Math.sin(timeRef.current * 15 + i * Math.PI) * 0.5
      }
    })

    if (groupRef.current) {
      groupRef.current.position.z = zPos
      groupRef.current.position.y = Math.abs(Math.sin(timeRef.current * 10)) * 0.05 + 0.15
    }
  })

  const xPos = side === "left" ? -4.5 : 4.5

  return (
    <group ref={groupRef} position={[xPos, 0.15, initialPosition]}>
      {/* Body */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.15, 0.15, 0.4]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.2, 0.25]}>
        <boxGeometry args={[0.12, 0.12, 0.15]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.05, 0.28, 0.25]}>
        <boxGeometry args={[0.03, 0.08, 0.03]} />
        <meshStandardMaterial color="#654321" />
      </mesh>
      <mesh position={[0.05, 0.28, 0.25]}>
        <boxGeometry args={[0.03, 0.08, 0.03]} />
        <meshStandardMaterial color="#654321" />
      </mesh>

      {/* Tail */}
      <mesh position={[0, 0.22, -0.25]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.03, 0.15, 0.03]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>

      {/* Legs */}
      {[
        [-0.05, 0, 0.12],
        [0.05, 0, 0.12],
        [-0.05, 0, -0.12],
        [0.05, 0, -0.12],
      ].map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) legsRef.current[i] = el
          }}
          position={pos as [number, number, number]}
        >
          <boxGeometry args={[0.03, 0.12, 0.03]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
      ))}
    </group>
  )
}

// Person Component
function Person({ initialPosition, side, color }: { initialPosition: number; side: "left" | "right"; color: string }) {
  const groupRef = useRef<THREE.Group>(null)
  const legsRef = useRef<THREE.Mesh[]>([])
  const armsRef = useRef<THREE.Mesh[]>([])
  const [zPos, setZPos] = useState(initialPosition)
  const timeRef = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    setZPos((prev) => {
      const newZ = prev - delta * 3
      return newZ < -50 ? 100 + Math.random() * 50 : newZ
    })

    // Animate legs and arms
    legsRef.current.forEach((leg, i) => {
      if (leg) {
        leg.rotation.x = Math.sin(timeRef.current * 8 + i * Math.PI) * 0.4
      }
    })
    armsRef.current.forEach((arm, i) => {
      if (arm) {
        arm.rotation.x = Math.sin(timeRef.current * 8 + i * Math.PI + Math.PI / 2) * 0.3
      }
    })

    if (groupRef.current) {
      groupRef.current.position.z = zPos
    }
  })

  const xPos = side === "left" ? -5 - Math.random() * 0.5 : 5 + Math.random() * 0.5

  return (
    <group ref={groupRef} position={[xPos, 0, initialPosition]}>
      {/* Head */}
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#ffdbac" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.25, 0.5, 0.15]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Legs */}
      {[
        [-0.07, 0.7, 0],
        [0.07, 0.7, 0],
      ].map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) legsRef.current[i] = el
          }}
          position={pos as [number, number, number]}
        >
          <boxGeometry args={[0.08, 0.5, 0.08]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
      ))}

      {/* Arms */}
      {[
        [-0.18, 1.2, 0],
        [0.18, 1.2, 0],
      ].map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) armsRef.current[i] = el
          }}
          position={pos as [number, number, number]}
        >
          <boxGeometry args={[0.06, 0.35, 0.06]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  )
}

// Building Component
function Building({
  position,
  type,
  height,
  width,
  isNight,
}: {
  position: [number, number, number]
  type: (typeof BUILDING_TYPES)[number]
  height: number
  width: number
  isNight: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const windowsGlow = isNight ? 0.8 : 0

  return (
    <group ref={groupRef} position={position}>
      {/* Main building structure */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, 3]} />
        <meshStandardMaterial color={type.color} metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Windows grid */}
      {Array.from({ length: Math.floor(height / 1.5) }).map((_, row) =>
        Array.from({ length: Math.floor(width / 1.2) }).map((_, col) => (
          <mesh key={`${row}-${col}`} position={[(col - Math.floor(width / 2.4) / 2) * 1.1, row * 1.5 + 1, 1.51]}>
            <planeGeometry args={[0.6, 0.8]} />
            <meshStandardMaterial
              color={isNight ? "#ffd700" : "#87ceeb"}
              emissive={isNight ? "#ffd700" : "#000000"}
              emissiveIntensity={windowsGlow * (Math.random() > 0.3 ? 1 : 0.2)}
              transparent
              opacity={0.9}
            />
          </mesh>
        ))
      )}

      {/* Shop sign */}
      {type.name !== "Skyscraper" && (
        <mesh position={[0, 2, 1.6]}>
          <boxGeometry args={[width * 0.8, 0.5, 0.1]} />
          <meshStandardMaterial color={type.accent} emissive={type.accent} emissiveIntensity={isNight ? 0.5 : 0.1} />
        </mesh>
      )}

      {/* Aviation light for tall buildings */}
      {height > 10 && (
        <mesh position={[0, height + 0.3, 0]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={isNight ? 2 : 0.5} />
        </mesh>
      )}

      {/* Roof details */}
      <mesh position={[0, height + 0.1, 0]}>
        <boxGeometry args={[width + 0.2, 0.2, 3.2]} />
        <meshStandardMaterial color="#404040" />
      </mesh>
    </group>
  )
}

// Street Lamp Component
function StreetLamp({ position, isNight }: { position: [number, number, number]; isNight: boolean }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 4, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} />
      </mesh>

      {/* Lamp arm */}
      <mesh position={[0.3, 3.8, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} />
      </mesh>

      {/* Light bulb */}
      <mesh position={[0.5, 3.6, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={isNight ? 3 : 0.3}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Point light */}
      {isNight && <pointLight position={[0.5, 3.5, 0]} color="#ffd700" intensity={5} distance={15} decay={2} />}
    </group>
  )
}

// Rain Drop Component
function RainDrop({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  const [pos, setPos] = useState(position)

  useFrame((_, delta) => {
    setPos((prev) => {
      let newY = prev[1] - delta * 30
      if (newY < 0) {
        newY = 15 + Math.random() * 5
      }
      return [prev[0], newY, prev[2]]
    })

    if (ref.current) {
      ref.current.position.y = pos[1]
    }
  })

  return (
    <mesh ref={ref} position={pos}>
      <cylinderGeometry args={[0.01, 0.01, 0.3, 4]} />
      <meshStandardMaterial color="#aaddff" transparent opacity={0.6} />
    </mesh>
  )
}

// Rain System Component
function RainSystem({ isRaining }: { isRaining: boolean }) {
  const raindrops = useMemo(() => {
    return Array.from({ length: 500 }).map((_, i) => ({
      id: i,
      position: [(Math.random() - 0.5) * 30, Math.random() * 20, (Math.random() - 0.5) * 100] as [
        number,
        number,
        number,
      ],
    }))
  }, [])

  if (!isRaining) return null

  return (
    <group>
      {raindrops.map((drop) => (
        <RainDrop key={drop.id} position={drop.position} />
      ))}
    </group>
  )
}

// Scrolling Buildings
function ScrollingBuildings({ isNight }: { isNight: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  const buildings = useMemo(() => {
    const leftBuildings = []
    const rightBuildings = []

    for (let i = 0; i < 30; i++) {
      const type = BUILDING_TYPES[Math.floor(Math.random() * BUILDING_TYPES.length)]
      const height = type.name === "Skyscraper" ? 15 + Math.random() * 10 : 4 + Math.random() * 6
      const width = 3 + Math.random() * 2

      leftBuildings.push({
        id: `left-${i}`,
        position: [-8 - Math.random() * 2, 0, i * 8 - 20] as [number, number, number],
        type,
        height,
        width,
      })

      const rightType = BUILDING_TYPES[Math.floor(Math.random() * BUILDING_TYPES.length)]
      const rightHeight = rightType.name === "Skyscraper" ? 15 + Math.random() * 10 : 4 + Math.random() * 6
      const rightWidth = 3 + Math.random() * 2

      rightBuildings.push({
        id: `right-${i}`,
        position: [8 + Math.random() * 2, 0, i * 8 - 20] as [number, number, number],
        type: rightType,
        height: rightHeight,
        width: rightWidth,
      })
    }

    return [...leftBuildings, ...rightBuildings]
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.position.z -= delta * 15

      if (groupRef.current.position.z < -50) {
        groupRef.current.position.z += 240
      }
    }
  })

  return (
    <group ref={groupRef}>
      {buildings.map((building) => (
        <Building
          key={building.id}
          position={building.position}
          type={building.type}
          height={building.height}
          width={building.width}
          isNight={isNight}
        />
      ))}
    </group>
  )
}

// Road Component
function Road() {
  const groupRef = useRef<THREE.Group>(null)
  const [offset, setOffset] = useState(0)

  useFrame((_, delta) => {
    setOffset((prev) => (prev + delta * 15) % 10)
  })

  return (
    <group ref={groupRef}>
      {/* Main road */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 300]} />
        <meshStandardMaterial color="#2c2c2c" roughness={0.9} />
      </mesh>

      {/* Road markings */}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh key={i} position={[0, 0.02, i * 8 - 150 - offset]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.2, 3]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}

      {/* Left sidewalk */}
      <mesh position={[-5, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2, 300]} />
        <meshStandardMaterial color="#808080" roughness={0.8} />
      </mesh>

      {/* Right sidewalk */}
      <mesh position={[5, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2, 300]} />
        <meshStandardMaterial color="#808080" roughness={0.8} />
      </mesh>

      {/* Curbs */}
      <mesh position={[-4, 0.15, 0]}>
        <boxGeometry args={[0.2, 0.3, 300]} />
        <meshStandardMaterial color="#606060" />
      </mesh>
      <mesh position={[4, 0.15, 0]}>
        <boxGeometry args={[0.2, 0.3, 300]} />
        <meshStandardMaterial color="#606060" />
      </mesh>
    </group>
  )
}

// Finish Line Component
function FinishLine() {
  const groupRef = useRef<THREE.Group>(null)

  return (
    <group ref={groupRef} position={[0, 0, 200]}>
      {/* Finish line arch */}
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[12, 1, 0.5]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>

      {/* Left pillar */}
      <mesh position={[-6, 2.5, 0]}>
        <boxGeometry args={[0.5, 5, 0.5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Right pillar */}
      <mesh position={[6, 2.5, 0]}>
        <boxGeometry args={[0.5, 5, 0.5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Checkered pattern */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-5.5 + i, 5, 0.26]}>
          <boxGeometry args={[1, 1, 0.01]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#000000" : "#ffffff"} />
        </mesh>
      ))}

      {/* FINISH text */}
      <Center position={[0, 6, 0]}>
        <Text3D font="/fonts/Inter_Bold.json" size={0.8} height={0.2}>
          FINISH
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.5} />
        </Text3D>
      </Center>

      {/* Ground finish line */}
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

// Evening Sky Component
function EveningSky({ isNight }: { isNight: boolean }) {
  const skyRef = useRef<THREE.Mesh>(null)

  return (
    <>
      {/* Gradient sky dome */}
      <mesh position={[0, 0, 0]} scale={[200, 200, 200]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          side={THREE.BackSide}
          vertexColors={false}
          color={isNight ? "#0a0a1a" : "#ff9966"}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Evening glow */}
      {!isNight && (
        <>
          <mesh position={[0, -50, 100]} rotation={[0, 0, 0]}>
            <planeGeometry args={[400, 150]} />
            <meshBasicMaterial color="#ffd93d" transparent opacity={0.3} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0, 100]} rotation={[0, 0, 0]}>
            <planeGeometry args={[400, 100]} />
            <meshBasicMaterial color="#ff6b6b" transparent opacity={0.2} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 50, 100]} rotation={[0, 0, 0]}>
            <planeGeometry args={[400, 80]} />
            <meshBasicMaterial color="#c44569" transparent opacity={0.15} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}

      {/* Stars at night */}
      {isNight && <Stars />}
    </>
  )
}

// Stars Component
function Stars() {
  const starsRef = useRef<THREE.Points>(null)
  const timeRef = useRef(0)

  const [positions] = useState(() => {
    const pos = new Float32Array(1000 * 3)
    for (let i = 0; i < 1000; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 300
      pos[i * 3 + 1] = Math.random() * 100 + 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 300
    }
    return pos
  })

  useFrame((_, delta) => {
    timeRef.current += delta
    if (starsRef.current) {
      starsRef.current.rotation.y = timeRef.current * 0.01
    }
  })

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={1000} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.5} color="#ffffff" transparent opacity={0.8} />
    </points>
  )
}

// Camera Controller
function CameraController() {
  const { camera } = useThree()
  const timeRef = useRef(0)

  useEffect(() => {
    camera.position.set(0, 3, -5)
    camera.lookAt(0, 2, 10)
  }, [camera])

  useFrame((_, delta) => {
    timeRef.current += delta
    // Subtle camera movement
    camera.position.x = Math.sin(timeRef.current * 0.5) * 0.3
    camera.position.y = 3 + Math.sin(timeRef.current * 0.3) * 0.2
  })

  return null
}

// Game UI Overlay
function GameUI({
  score,
  isRaining,
  isNight,
}: {
  score: number
  isRaining: boolean
  isNight: boolean
}) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Title */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.8)" }}>
          Autorickshaw Odyssey
        </h1>
      </div>

      {/* Score */}
      <div className="absolute top-4 left-4 bg-black/50 px-4 py-2 rounded-lg">
        <p className="text-white text-xl font-bold">Distance: {Math.floor(score)}m</p>
      </div>

      {/* Weather indicator */}
      <div className="absolute top-4 right-4 bg-black/50 px-4 py-2 rounded-lg">
        <p className="text-white text-lg">
          {isRaining ? "Drizzling" : "Clear"} | {isNight ? "Night" : "Evening"}
        </p>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-6 py-3 rounded-lg">
        <p className="text-white text-center">Watch the autorickshaw journey through the city!</p>
      </div>
    </div>
  )
}

// Main Scene Component
function Scene() {
  const [score, setScore] = useState(0)
  const [isRaining, setIsRaining] = useState(false)
  const [isNight, setIsNight] = useState(false)

  // Score counter
  useEffect(() => {
    const interval = setInterval(() => {
      setScore((prev) => prev + 1)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  // Day/Night cycle (every 20 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsNight((prev) => !prev)
    }, 20000)
    return () => clearInterval(interval)
  }, [])

  // Intermittent rain (random intervals)
  useEffect(() => {
    const startRain = () => {
      setIsRaining(true)
      // Rain lasts 6-10 seconds
      const rainDuration = 6000 + Math.random() * 4000
      setTimeout(() => {
        setIsRaining(false)
        // Next rain in 10-18 seconds
        const nextRainDelay = 10000 + Math.random() * 8000
        setTimeout(startRain, nextRainDelay)
      }, rainDuration)
    }

    // First rain after 5-10 seconds
    const initialDelay = 5000 + Math.random() * 5000
    const timeout = setTimeout(startRain, initialDelay)

    return () => clearTimeout(timeout)
  }, [])

  // Generate dogs
  const dogs = useMemo(() => {
    return Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      initialPosition: Math.random() * 150 - 25,
      side: i % 2 === 0 ? "left" : ("right" as "left" | "right"),
    }))
  }, [])

  // Generate people
  const people = useMemo(() => {
    const colors = ["#e74c3c", "#3498db", "#2ecc71", "#9b59b6", "#f39c12", "#1abc9c", "#e91e63", "#00bcd4"]
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      initialPosition: Math.random() * 150 - 25,
      side: i % 2 === 0 ? "left" : ("right" as "left" | "right"),
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
  }, [])

  // Generate street lamps
  const streetLamps = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      position: [i % 2 === 0 ? -5.5 : 5.5, 0, i * 15 - 50] as [number, number, number],
    }))
  }, [])

  return (
    <>
      <CameraController />

      {/* Lighting */}
      <ambientLight intensity={isNight ? 0.2 : 0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={isNight ? 0.3 : 1}
        color={isNight ? "#4169e1" : "#ffd700"}
        castShadow
      />

      {/* Evening sky with pink/red/yellow hues */}
      <EveningSky isNight={isNight} />

      {/* Sun/Moon */}
      <mesh position={[50, 30, 100]}>
        <sphereGeometry args={[8, 32, 32]} />
        <meshBasicMaterial color={isNight ? "#f5f5dc" : "#ff6b35"} />
      </mesh>

      {/* Road */}
      <Road />

      {/* Autorickshaw */}
      <Autorickshaw position={[0, 0.2, 0]} />

      {/* Buildings */}
      <ScrollingBuildings isNight={isNight} />

      {/* Street lamps */}
      {streetLamps.map((lamp) => (
        <StreetLamp key={lamp.id} position={lamp.position} isNight={isNight} />
      ))}

      {/* Dogs */}
      {dogs.map((dog) => (
        <Dog key={dog.id} initialPosition={dog.initialPosition} side={dog.side} />
      ))}

      {/* People */}
      {people.map((person) => (
        <Person key={person.id} initialPosition={person.initialPosition} side={person.side} color={person.color} />
      ))}

      {/* Rain */}
      <RainSystem isRaining={isRaining} />

      {/* Finish Line */}
      <FinishLine />

      {/* Fog effect */}
      <fog attach="fog" args={[isNight ? "#0a0a1a" : "#ff9966", 20, 150]} />

      {/* UI Overlay */}
      <Html fullscreen>
        <GameUI score={score} isRaining={isRaining} isNight={isNight} />
      </Html>
    </>
  )
}

// Main Game Component
export default function Game() {
  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#1a0a2e] via-[#ff6b6b] to-[#ffd93d]">
      <Canvas shadows camera={{ fov: 75, near: 0.1, far: 1000 }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
