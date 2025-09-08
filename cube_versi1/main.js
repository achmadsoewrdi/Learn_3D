import * as THREE from "three";

// 1. menambahkan scene
const scene = new THREE.Scene();
scene.background = new THREE.Color("#F0F0F0");

// 2. menambahkan kamera
const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;
// 3. membuat dan menambahkan objek kubus
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshLambertMaterial({
  color: "#468585",
  emissive: "#468585",
  emissiveIntensity: 0.1,
});

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
// 4. menambahkan pencahayaan
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(1, 1, 1);
scene.add(light);

// 5. setup Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.domElement.style.width = "100%";
renderer.domElement.style.height = "100%";
document.body.appendChild(renderer.domElement);

// resize handler
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Mendeteksi gerakan Mouse
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener("mousemove", (event) => {
  // rubah posisi mouse
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

// 6. animasi 3d
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  // update raycaster
  raycaster.setFromCamera(mouse, camera);
  const intersect = raycaster.intersectObject(cube);

  if (intersect.length > 0) {
    cube.scale.lerp(new THREE.Vector3(1.2, 1.2, 1.2), 0.1); // smooth naik
  } else {
    cube.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1); // smooth turun
  }
  renderer.render(scene, camera);
}

animate();
