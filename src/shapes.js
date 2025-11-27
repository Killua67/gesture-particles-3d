import * as THREE from 'three';

export const Shapes = {
    heart: (count) => {
        const points = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            const z = (Math.random() - 0.5) * 5; // Thickness
            points.push(new THREE.Vector3(x, y, z));
        }
        return points;
    },
    flower: (count) => {
        const points = [];
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI;
            const r = 10 + 5 * Math.sin(5 * theta); // Flower petal shape
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi) * 0.5; // Flattened
            points.push(new THREE.Vector3(x, y, z));
        }
        return points;
    },
    star: (count) => {
        const points = [];
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const r = 10 * (1 + 0.5 * Math.sin(5 * theta));
            const x = r * Math.cos(theta);
            const y = r * Math.sin(theta);
            const z = (Math.random() - 0.5) * 2;
            points.push(new THREE.Vector3(x, y, z));
        }
        return points;
    },
    sphere: (count) => {
        const points = [];
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 12;
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);
            points.push(new THREE.Vector3(x, y, z));
        }
        return points;
    },
    fireworks: (count) => {
        const points = [];
        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI;
            const r = Math.random() * 20;
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);
            points.push(new THREE.Vector3(x, y, z));
        }
        return points;
    }
};
