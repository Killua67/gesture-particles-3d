import * as THREE from 'three';
import { Shapes } from './shapes.js';

export class ParticleSystem {
    constructor(scene, count = 5000) {
        this.scene = scene;
        this.count = count;
        this.geometry = new THREE.BufferGeometry();
        this.positions = new Float32Array(count * 3);
        this.targetPositions = new Float32Array(count * 3);
        this.colors = new Float32Array(count * 3);

        // Initial positions (random)
        for (let i = 0; i < count * 3; i++) {
            this.positions[i] = (Math.random() - 0.5) * 100;
            this.targetPositions[i] = this.positions[i];
            this.colors[i] = 1; // White
        }

        this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
        this.geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

        const sprite = this.getTexture();

        this.material = new THREE.PointsMaterial({
            size: 0.5, // Increased size slightly
            map: sprite,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            transparent: true,
            opacity: 0.9 // Increased opacity
        });

        this.points = new THREE.Points(this.geometry, this.material);
        this.scene.add(this.points);

        this.currentShape = 'sphere';
        this.setShape('sphere');
    }

    getTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const context = canvas.getContext('2d');
        const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255,255,255,1)');
        gradient.addColorStop(0.2, 'rgba(255,255,255,0.8)');
        gradient.addColorStop(0.5, 'rgba(255,255,255,0.2)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        context.fillStyle = gradient;
        context.fillRect(0, 0, 32, 32);
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }

    setShape(shapeName) {
        if (!Shapes[shapeName]) return;
        this.currentShape = shapeName;
        const points = Shapes[shapeName](this.count);

        for (let i = 0; i < this.count; i++) {
            const p = points[i];
            this.targetPositions[i * 3] = p.x;
            this.targetPositions[i * 3 + 1] = p.y;
            this.targetPositions[i * 3 + 2] = p.z;
        }
    }

    setColor(hexColor) {
        const color = new THREE.Color(hexColor);
        const colors = this.geometry.attributes.color.array;
        for (let i = 0; i < this.count; i++) {
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }
        this.geometry.attributes.color.needsUpdate = true;
    }

    update(deltaTime, handState) {
        const positions = this.geometry.attributes.position.array;
        const speed = 2.0 * deltaTime;

        // Hand interaction: scale and spread
        // handState.openness: 0 (closed) to 1 (open)
        // handState.present: boolean

        let scale = 1.0;
        let spread = 0.0;

        if (handState && handState.present) {
            // Map openness to scale/spread
            // Closed hand (0) -> Scale down (0.5), Spread 0
            // Open hand (1) -> Scale up (1.5), Spread 5
            scale = 0.5 + handState.openness * 1.5; // 0.5 to 2.0
            spread = handState.openness * 5.0;
        }

        for (let i = 0; i < this.count; i++) {
            let tx = this.targetPositions[i * 3] * scale;
            let ty = this.targetPositions[i * 3 + 1] * scale;
            let tz = this.targetPositions[i * 3 + 2] * scale;

            // Add spread noise
            if (spread > 0) {
                tx += (Math.random() - 0.5) * spread;
                ty += (Math.random() - 0.5) * spread;
                tz += (Math.random() - 0.5) * spread;
            }

            positions[i * 3] += (tx - positions[i * 3]) * speed;
            positions[i * 3 + 1] += (ty - positions[i * 3 + 1]) * speed;
            positions[i * 3 + 2] += (tz - positions[i * 3 + 2]) * speed;
        }

        this.geometry.attributes.position.needsUpdate = true;

        // Rotate the whole system slowly
        this.points.rotation.y += 0.1 * deltaTime;
    }
}
