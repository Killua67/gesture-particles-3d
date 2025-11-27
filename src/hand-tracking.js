import { Hands } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';

export function startHandTracking(onHandStateChange) {
    const videoElement = document.createElement('video');
    // Debug: Show camera feed
    videoElement.style.position = 'absolute';
    videoElement.style.bottom = '0';
    videoElement.style.left = '0';
    videoElement.style.width = '160px';
    videoElement.style.height = '120px';
    videoElement.style.zIndex = '100';
    videoElement.style.transform = 'scaleX(-1)'; // Mirror
    videoElement.setAttribute('autoplay', '');
    videoElement.setAttribute('playsinline', '');
    document.body.appendChild(videoElement);

    const hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });

    hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            console.log("Hand detected!");
            const landmarks = results.multiHandLandmarks[0];

            // Calculate "openness" based on distance between wrist (0) and average of finger tips (8, 12, 16, 20)
            // Or simply distance between thumb (4) and index (8) for pinch

            // Let's use average distance of finger tips from wrist to detect open vs closed fist
            const wrist = landmarks[0];
            const tips = [8, 12, 16, 20]; // Index, Middle, Ring, Pinky tips

            let totalDist = 0;
            tips.forEach(idx => {
                const tip = landmarks[idx];
                const dist = Math.sqrt(
                    Math.pow(tip.x - wrist.x, 2) +
                    Math.pow(tip.y - wrist.y, 2) +
                    Math.pow(tip.z - wrist.z, 2)
                );
                totalDist += dist;
            });

            const avgDist = totalDist / 4;

            // Normalize: Closed fist ~0.1-0.2, Open hand ~0.4-0.5 (depending on camera distance)
            // We can clamp and map this to 0-1
            // This is a rough approximation

            let openness = (avgDist - 0.15) / (0.4 - 0.15);
            openness = Math.max(0, Math.min(1, openness));

            console.log("Openness:", openness);

            onHandStateChange({
                present: true,
                openness: openness,
                landmarks: landmarks
            });
        } else {
            console.log("No hand detected");
            onHandStateChange({
                present: false,
                openness: 0
            });
        }
    });

    const camera = new Camera(videoElement, {
        onFrame: async () => {
            await hands.send({ image: videoElement });
        },
        width: 640,
        height: 480
    });

    camera.start()
        .then(() => console.log("Camera started"))
        .catch(err => console.error("Camera error:", err));
}
