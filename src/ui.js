export function initUI(particleSystem) {
    const shapeBtns = document.querySelectorAll('.shape-btn');
    const colorPicker = document.getElementById('color-picker');
    const fullscreenBtn = document.getElementById('fullscreen-btn');

    shapeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            shapeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Set shape
            const shape = btn.dataset.shape;
            particleSystem.setShape(shape);
        });
    });

    colorPicker.addEventListener('input', (e) => {
        particleSystem.setColor(e.target.value);
    });

    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });
}
