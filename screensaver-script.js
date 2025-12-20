class Screensaver {
    constructor() {
        this.canvas = document.getElementById('screensaver');
        this.ctx = this.canvas.getContext('2d');
        this.isPlaying = true;
        this.currentEffect = 'particles';
        this.animationId = null;

        this.setupCanvas();
        this.setupEventListeners();
        this.updateTime();
        this.startEffect();
    }

    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            this.startEffect(); // Restart effect on resize
        });
    }

    setupEventListeners() {
        // Play/Pause button
        const playPauseBtn = document.getElementById('playPauseBtn');
        playPauseBtn.addEventListener('click', () => this.togglePlayPause());

        // Effect buttons
        const effectBtns = document.querySelectorAll('.effect-btn');
        effectBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                effectBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.changeEffect(btn.dataset.effect);
            });
        });

        // Fullscreen button
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.togglePlayPause();
            } else if (e.code === 'KeyF') {
                this.toggleFullscreen();
            }
        });
    }

    updateTime() {
        const timeElement = document.getElementById('time');
        const updateClock = () => {
            const now = new Date();
            timeElement.textContent = now.toLocaleTimeString();
        };
        updateClock();
        setInterval(updateClock, 1000);
    }

    togglePlayPause() {
        this.isPlaying = !this.isPlaying;
        const pauseIcon = document.querySelector('.pause-icon');
        const playIcon = document.querySelector('.play-icon');

        if (this.isPlaying) {
            pauseIcon.style.display = 'inline';
            playIcon.style.display = 'none';
            this.animate();
        } else {
            pauseIcon.style.display = 'none';
            playIcon.style.display = 'inline';
            cancelAnimationFrame(this.animationId);
        }
    }

    changeEffect(effectName) {
        this.currentEffect = effectName;
        document.getElementById('effectName').textContent =
            effectName.charAt(0).toUpperCase() + effectName.slice(1);
        this.startEffect();
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }

    startEffect() {
        cancelAnimationFrame(this.animationId);

        // Initialize effect-specific variables
        switch(this.currentEffect) {
            case 'particles':
                this.initParticles();
                break;
            case 'waves':
                this.initWaves();
                break;
            case 'starfield':
                this.initStarfield();
                break;
            case 'plasma':
                this.initPlasma();
                break;
            case 'matrix':
                this.initMatrix();
                break;
            case 'fireworks':
                this.initFireworks();
                break;
        }

        if (this.isPlaying) {
            this.animate();
        }
    }

    animate() {
        switch(this.currentEffect) {
            case 'particles':
                this.animateParticles();
                break;
            case 'waves':
                this.animateWaves();
                break;
            case 'starfield':
                this.animateStarfield();
                break;
            case 'plasma':
                this.animatePlasma();
                break;
            case 'matrix':
                this.animateMatrix();
                break;
            case 'fireworks':
                this.animateFireworks();
                break;
        }

        if (this.isPlaying) {
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }

    // PARTICLES EFFECT
    initParticles() {
        this.particles = [];
        const particleCount = Math.min(150, Math.floor((this.canvas.width * this.canvas.height) / 15000));

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 3 + 1,
                color: `hsl(${Math.random() * 360}, 70%, 60%)`
            });
        }
    }

    animateParticles() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.fill();

            // Connect nearby particles
            this.particles.forEach(other => {
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 100)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(other.x, other.y);
                    this.ctx.stroke();
                }
            });
        });
    }

    // WAVES EFFECT
    initWaves() {
        this.waveTime = 0;
        this.waves = [];
        for (let i = 0; i < 5; i++) {
            this.waves.push({
                amplitude: Math.random() * 50 + 30,
                frequency: Math.random() * 0.02 + 0.01,
                speed: Math.random() * 0.02 + 0.01,
                offset: Math.random() * Math.PI * 2,
                color: `hsl(${180 + i * 30}, 70%, 50%)`
            });
        }
    }

    animateWaves() {
        this.ctx.fillStyle = 'rgba(10, 10, 30, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.waveTime += 0.02;

        this.waves.forEach((wave, index) => {
            this.ctx.beginPath();
            this.ctx.moveTo(0, this.canvas.height / 2);

            for (let x = 0; x < this.canvas.width; x++) {
                const y = this.canvas.height / 2 +
                         Math.sin(x * wave.frequency + this.waveTime + wave.offset) * wave.amplitude +
                         Math.sin(x * wave.frequency * 0.5 + this.waveTime * 0.5) * wave.amplitude * 0.5;
                this.ctx.lineTo(x, y);
            }

            this.ctx.strokeStyle = wave.color;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            this.ctx.lineTo(this.canvas.width, this.canvas.height);
            this.ctx.lineTo(0, this.canvas.height);
            this.ctx.fillStyle = wave.color.replace('50%', '20%').replace(')', ', 0.1)').replace('hsl', 'hsla');
            this.ctx.fill();
        });
    }

    // STARFIELD EFFECT
    initStarfield() {
        this.stars = [];
        const starCount = Math.min(200, Math.floor((this.canvas.width * this.canvas.height) / 10000));

        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width - this.canvas.width / 2,
                y: Math.random() * this.canvas.height - this.canvas.height / 2,
                z: Math.random() * this.canvas.width,
                size: Math.random() * 2
            });
        }
    }

    animateStarfield() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;

        this.stars.forEach(star => {
            star.z -= 5;

            if (star.z <= 0) {
                star.z = this.canvas.width;
                star.x = Math.random() * this.canvas.width - centerX;
                star.y = Math.random() * this.canvas.height - centerY;
            }

            const k = 128 / star.z;
            const px = star.x * k + centerX;
            const py = star.y * k + centerY;

            if (px >= 0 && px <= this.canvas.width && py >= 0 && py <= this.canvas.height) {
                const size = (1 - star.z / this.canvas.width) * star.size * 3;
                const brightness = (1 - star.z / this.canvas.width);

                this.ctx.beginPath();
                this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
                this.ctx.fillRect(px, py, size, size);
            }
        });
    }

    // PLASMA EFFECT
    initPlasma() {
        this.plasmaTime = 0;
    }

    animatePlasma() {
        const imageData = this.ctx.createImageData(this.canvas.width, this.canvas.height);
        const data = imageData.data;

        this.plasmaTime += 0.02;

        for (let y = 0; y < this.canvas.height; y += 2) {
            for (let x = 0; x < this.canvas.width; x += 2) {
                const value = Math.sin(x / 50 + this.plasmaTime) +
                             Math.sin(y / 50 + this.plasmaTime) +
                             Math.sin((x + y) / 50 + this.plasmaTime) +
                             Math.sin(Math.sqrt(x * x + y * y) / 50 + this.plasmaTime);

                const index = (y * this.canvas.width + x) * 4;
                const color = (value + 4) / 8 * 255;

                data[index] = Math.sin(value + this.plasmaTime) * 127 + 128;
                data[index + 1] = Math.sin(value + this.plasmaTime + 2) * 127 + 128;
                data[index + 2] = Math.sin(value + this.plasmaTime + 4) * 127 + 128;
                data[index + 3] = 255;
            }
        }

        this.ctx.putImageData(imageData, 0, 0);
    }

    // MATRIX RAIN EFFECT
    initMatrix() {
        this.matrixColumns = Math.floor(this.canvas.width / 20);
        this.matrixDrops = Array(this.matrixColumns).fill(1);
        this.matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    }

    animateMatrix() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#0F0';
        this.ctx.font = '15px monospace';

        for (let i = 0; i < this.matrixDrops.length; i++) {
            const char = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
            const x = i * 20;
            const y = this.matrixDrops[i] * 20;

            this.ctx.fillText(char, x, y);

            if (y > this.canvas.height && Math.random() > 0.975) {
                this.matrixDrops[i] = 0;
            }

            this.matrixDrops[i]++;
        }
    }

    // FIREWORKS EFFECT
    initFireworks() {
        this.fireworks = [];
        this.particles = [];
        this.fireworkInterval = setInterval(() => {
            if (this.isPlaying && this.currentEffect === 'fireworks') {
                this.createFirework();
            }
        }, 1000);
    }

    createFirework() {
        const x = Math.random() * this.canvas.width;
        const targetY = Math.random() * this.canvas.height * 0.5;

        this.fireworks.push({
            x: x,
            y: this.canvas.height,
            targetY: targetY,
            speed: 5,
            exploded: false,
            hue: Math.random() * 360
        });
    }

    animateFireworks() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Animate fireworks
        for (let i = this.fireworks.length - 1; i >= 0; i--) {
            const fw = this.fireworks[i];

            if (!fw.exploded) {
                fw.y -= fw.speed;

                this.ctx.beginPath();
                this.ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
                this.ctx.fillStyle = `hsl(${fw.hue}, 100%, 50%)`;
                this.ctx.fill();

                if (fw.y <= fw.targetY) {
                    fw.exploded = true;
                    // Create explosion particles
                    for (let j = 0; j < 50; j++) {
                        const angle = (Math.PI * 2 * j) / 50;
                        const speed = Math.random() * 3 + 2;
                        this.particles.push({
                            x: fw.x,
                            y: fw.y,
                            vx: Math.cos(angle) * speed,
                            vy: Math.sin(angle) * speed,
                            life: 1,
                            hue: fw.hue
                        });
                    }
                    this.fireworks.splice(i, 1);
                }
            }
        }

        // Animate particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];

            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // Gravity
            p.life -= 0.01;

            if (p.life > 0) {
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                this.ctx.fillStyle = `hsla(${p.hue}, 100%, 50%, ${p.life})`;
                this.ctx.fill();
            } else {
                this.particles.splice(i, 1);
            }
        }
    }
}

// Initialize screensaver when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Screensaver();
});
