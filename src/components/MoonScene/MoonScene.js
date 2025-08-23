import React, { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

const Moon = ({ buttonClicked, onOutOfView }) => {
  const moonRef = useRef();
  const colorMap = useLoader(TextureLoader, "/moon.jpg");
  let rotation = 0.0015;
  let positionZ = 0.01;
  let positionY = 0.01;

  useFrame(({ camera, size }) => {
    if (!moonRef.current) return;

    moonRef.current.rotation.y += rotation;
    if (buttonClicked) {

      if(positionZ < 0.07){
        positionZ += 0.005;
      }
      moonRef.current.position.z += positionZ;
      if(positionY < 0.07){
        positionY += 0.005
      }
      moonRef.current.position.y -= positionY;
    }

    const radiusWorld = 2 * moonRef.current.scale.x;

    const topPoint = moonRef.current.position.clone().add({
      x: 0,
      y: radiusWorld,
      z: 0,
    });

    topPoint.project(camera);
    const topScreenY = (1 - topPoint.y) * size.height / 2;

    if (topScreenY > size.height) {
      onOutOfView();
    }
  });


  return (
    <mesh
      ref={moonRef}
      position={[-4, -4.8, 0]}
      scale={4.5}
    >
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial map={colorMap} roughness={1} metalness={0} />
    </mesh>
  );
};

const MoonScene = ({ buttonClicked, showMoon, setShowMoon }) => {
  return (
    <>
      <ambientLight intensity={2} />
      {showMoon && (
        <Moon
          buttonClicked={buttonClicked}
          onOutOfView={() => setShowMoon(false)}
        />
      )}
    </>
  );
};

export default MoonScene;
