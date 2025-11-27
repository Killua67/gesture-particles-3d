
import './style.css';
import { initScene } from './scene.js';
import { ParticleSystem } from './particles.js';
import { startHandTracking } from './hand-tracking.js';
import { initUI } from './ui.js';
import * as THREE from 'three';

const { scene, camera, renderer } = initScene();

// Initialize Particle System
const particleSystem = new ParticleSystem(scene);

// Initialize UI
initUI(particleSystem);

// Hand State
let handState = {
    present: false,
    openness: 0,
    landmarks: null
};

// Start Hand Tracking
startHandTracking((state) => {
    handState = state;
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const deltaTime = clock.getDelta();
    particleSystem.update(deltaTime, handState);

    renderer.render(scene, camera);
}

animate();

