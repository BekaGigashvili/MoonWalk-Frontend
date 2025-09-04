import React, { useRef, useEffect } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, AdditiveBlending, BackSide } from "three";

const Earth = ({ active }) => {
  const earthRef = useRef();
  const atmosphereRef = useRef();
  const earthTexture = useLoader(TextureLoader, "/earth.jpg");

  useEffect(() => {
    if (earthRef.current && atmosphereRef.current) {
      earthRef.current.scale.set(0, 0, 0);
      atmosphereRef.current.scale.set(0, 0, 0);
    }
  }, []);

  useFrame(() => {
    if (!earthRef.current || !atmosphereRef.current) return;

    earthRef.current.rotation.y += 0.001;

    const targetScale = active ? 1 : 0;
    const scaleSpeed = 0.01; 

    let currentScale = earthRef.current.scale.x;

    if (active && currentScale < targetScale) {
      currentScale = Math.min(currentScale + scaleSpeed, targetScale);
    } else if (!active && currentScale > targetScale) {
      currentScale = Math.max(currentScale - scaleSpeed, targetScale);
    }

    earthRef.current.scale.set(currentScale, currentScale, currentScale);
    atmosphereRef.current.scale.set(currentScale * 1.35, currentScale * 1.35, currentScale * 1.35);
  });

  const atmosphereShader = {
    uniforms: {},
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.8 - dot(vNormal, vec3(0.0, 0.3, 1.0)), 3.0);
        gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
      }
    `,
  };

  return (
    <group position={[0, -5, 0]}>
      <mesh ref={earthRef}>
        <sphereGeometry args={[9, 64, 64]} />
        <meshStandardMaterial map={earthTexture} />
      </mesh>

      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[9, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereShader.vertexShader}
          fragmentShader={atmosphereShader.fragmentShader}
          uniforms={atmosphereShader.uniforms}
          transparent
          blending={AdditiveBlending}
          side={BackSide}
        />
      </mesh>
    </group>
  );
};

export default Earth;
