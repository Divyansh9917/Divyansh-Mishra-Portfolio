'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingObjectProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Custom GLSL Fresnel shader that gives the central core a subtle
 * holographic rim glow without expensive post-processing passes.
 */
const fresnelVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fresnelFragmentShader = /* glsl */ `
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);
    float pulse = 0.85 + 0.15 * sin(uTime * 1.4);
    vec3 color = mix(uColorInner, uColorOuter, fresnel);
    float alpha = clamp(fresnel * 0.72 * pulse, 0.0, 0.85);
    gl_FragColor = vec4(color, alpha);
  }
`;

interface NodeEdge {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  offset: number;
  color: string;
}

/**
 * Distributed-systems orbital centerpiece:
 * - Inner faceted core with subtle Fresnel atmospheric halo
 * - Dual rotating wireframe icosahedron cages
 * - Tilted orbital rings representing synchronized clusters
 * - Fibonacci-distributed network nodes connected by live signal pulses
 */
export function FloatingObject({ scrollProgressRef }: FloatingObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.LineSegments>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const fresnelMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColorInner: { value: new THREE.Color('#3b82f6') },
          uColorOuter: { value: new THREE.Color('#22d3ee') },
          uTime: { value: 0 },
        },
        vertexShader: fresnelVertexShader,
        fragmentShader: fresnelFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  // Wireframe edges geometry derived from a subdivided icosahedron
  const outerWireframeGeo = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.75, 1);
    const edges = new THREE.EdgesGeometry(ico);
    ico.dispose();
    return edges;
  }, []);

  const innerWireframeGeo = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(0.95, 0);
    const edges = new THREE.EdgesGeometry(ico);
    ico.dispose();
    return edges;
  }, []);

  // Build evenly spaced network nodes on a sphere (Fibonacci lattice)
  const { nodePositions, edgeGeometry, pulses } = useMemo(() => {
    const count = 16;
    const radius = 2.38;
    const positions: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      positions.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius * 0.92,
          Math.sin(theta) * r * radius
        )
      );
    }

    // Connect nearby nodes to form a sparse distributed-mesh topology
    const linePoints: number[] = [];
    const edges: NodeEdge[] = [];
    const colors = ['#3b82f6', '#22d3ee', '#8b5cf6'];

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = positions[i].distanceTo(positions[j]);
        if (dist < 2.35) {
          linePoints.push(
            positions[i].x,
            positions[i].y,
            positions[i].z,
            positions[j].x,
            positions[j].y,
            positions[j].z
          );
          if (edges.length < 18 && (i + j) % 2 === 0) {
            edges.push({
              start: positions[i],
              end: positions[j],
              speed: 0.24 + ((i * 7 + j * 3) % 10) * 0.032,
              offset: ((i * 13 + j * 5) % 100) / 100,
              color: colors[edges.length % colors.length],
            });
          }
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));

    return { nodePositions: positions, edgeGeometry: geo, pulses: edges };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current;

    fresnelMaterial.uniforms.uTime.value = t;

    if (groupRef.current) {
      // Smooth mouse-reactive tilt combined with gentle continuous rotation
      const targetRotX = state.pointer.y * 0.3 + scroll * 0.9;
      const targetRotY = state.pointer.x * 0.42 + t * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 2.8
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 2.8
      );
      // Float softly and recede gently as the user scrolls past the hero
      groupRef.current.position.y = Math.sin(t * 0.7) * 0.14 - scroll * 0.8;
      const scale = Math.max(0.76, 1 - scroll * 0.28);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, scale, dt * 3.5)
      );
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.35;
      innerCoreRef.current.rotation.z += dt * 0.18;
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.y += dt * 0.08;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.22;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.16;
    }

    // Move message-passing pulses along network edges
    pulses.forEach((edge, idx) => {
      const mesh = pulseRefs.current[idx];
      if (!mesh) return;
      const alpha = (t * edge.speed + edge.offset) % 1;
      mesh.position.lerpVectors(edge.start, edge.end, alpha);
      const pulseScale = 0.7 + Math.sin(alpha * Math.PI) * 0.85;
      mesh.scale.setScalar(pulseScale);
    });
  });

  return (
    <group ref={groupRef}>
      {/* Obsidian reflective core */}
      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#0a1020"
          metalness={0.85}
          roughness={0.22}
          emissive="#1d4ed8"
          emissiveIntensity={0.42}
        />
      </mesh>

      {/* Inner electric wireframe accent */}
      <lineSegments geometry={innerWireframeGeo}>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.7} />
      </lineSegments>

      {/* Volumetric Fresnel glow shell */}
      <mesh material={fresnelMaterial}>
        <sphereGeometry args={[1.48, 40, 40]} />
      </mesh>

      {/* Outer geometric cage */}
      <lineSegments ref={outerCageRef} geometry={outerWireframeGeo}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.28} />
      </lineSegments>

      {/* Equatorial orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.4, 0.35, 0]}>
        <torusGeometry args={[2.12, 0.011, 16, 128]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.42} />
      </mesh>
      <mesh ref={ringBRef} rotation={[Math.PI / 1.7, -0.55, 0.2]}>
        <torusGeometry args={[2.65, 0.008, 16, 128]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} />
      </mesh>

      {/* Mesh network connections */}
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.18} />
      </lineSegments>

      {/* Distributed cluster nodes */}
      {nodePositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <sphereGeometry args={[idx % 4 === 0 ? 0.075 : 0.048, 16, 16]} />
            <meshBasicMaterial
              color={
                idx % 3 === 0 ? '#22d3ee' : idx % 3 === 1 ? '#60a5fa' : '#a78bfa'
              }
            />
          </mesh>
          {/* Soft additive halo sprite around primary nodes */}
          {idx % 3 === 0 && (
            <mesh>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshBasicMaterial
                color="#22d3ee"
                transparent
                opacity={0.14}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          )}
        </group>
      ))}

      {/* Animated data packets travelling between nodes */}
      {pulses.map((edge, idx) => (
        <mesh
          key={`pulse-${idx}`}
          ref={(el) => {
            pulseRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshBasicMaterial
            color={edge.color}
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
