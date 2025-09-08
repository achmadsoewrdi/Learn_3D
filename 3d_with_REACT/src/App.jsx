import {Canvas, useFrame} from '@react-three/fiber'
import { useRef } from 'react';
import { OrbitControls, Sparkles } from '@react-three/drei';

const RotatingCube = () => {
  const meshRef = useRef();
  useFrame(() => {
    if(meshRef.current){
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  })
  return(
    <mesh ref={meshRef}>
      <cylinderGeometry args={[1, 1, 1]} />
      <meshLambertMaterial color="#468585" emissive="#468585"/>
      <Sparkles count={200} scale={1} size={7} speed={0.002} noise={0.2} color="orange"/>
    </mesh>
  )
}

const App = () => {
  return(
    // adding canvas
    <Canvas style={{height: '100vh', width: '100vw', display: 'flex', justifyContent:'center', alignItems:'center'}}>
      {/* control camera */}
      <OrbitControls enableZoom enablePan enableRotate/>
      {/* penambahan cahaya */}
      <directionalLight position={[1,1,1]} intensity={10} color={0x9CDBA6}/>
      <directionalLight position={[0,1,0]} intensity={10} color={0x9CDBA6}/>
      {/* penambahan background */}
      <color attach="background" args={['#F0F0F0']} />

      <RotatingCube />
      
    </Canvas>
    
  )
}

export default App;