// Animation sequence controller
class PortfolioAnimation {
    constructor() {
        this.currentStep = 0;
        this.typingSpeed = 100;
        this.chart = null;
        this.init();
    }

    init() {
        // Start the animation sequence
        setTimeout(() => this.startSequence(), 1000);
    }

    async startSequence() {
        // Step 1: Show intro text for 3 seconds
        await this.sleep(3000);
        
        // Step 2: Fade out intro, fade in split screen
        this.fadeToSplitScreen();
        
        // Step 3: Start typing animation (left side)
        setTimeout(() => this.startTyping(), 1500);
        
        // Step 4: Start chart animation (right side)
        setTimeout(() => this.startChartAnimation(), 2500);
        
        // Step 5: Animate stats
        setTimeout(() => this.animateStats(), 4000);
        
        // Step 6: Merge to final screen
        setTimeout(() => this.showFinalScreen(), 8000);
    }

    fadeToSplitScreen() {
        const introScreen = document.getElementById('intro-screen');
        const splitContainer = document.getElementById('split-container');
        
        introScreen.classList.add('fade-out');
        
        setTimeout(() => {
            splitContainer.classList.add('active');
        }, 500);
    }

    async startTyping() {
        const container = document.getElementById('typing-container');
        const cursor = document.getElementById('cursor');
        
        const commands = [
            '> $ npm start',
            '> Launching Web App...',
            '> Loading dependencies...',
            '> ✓ Server started on port 3000',
            '> ✓ Database connected',
            '> ✓ API endpoints ready',
            '> Building production bundle...',
            '> ✓ Build complete!',
            '> Ready for deployment 🚀'
        ];

        for (let i = 0; i < commands.length; i++) {
            await this.typeCommand(container, commands[i]);
            await this.sleep(300);
        }
        
        // Hide cursor after typing is complete
        cursor.style.display = 'none';
    }

    async typeCommand(container, text) {
        const div = document.createElement('div');
        div.style.marginBottom = '8px';
        container.appendChild(div);

        for (let i = 0; i < text.length; i++) {
            div.textContent = text.substring(0, i + 1);
            await this.sleep(this.typingSpeed);
        }
    }

    startChartAnimation() {
        const ctx = document.getElementById('dataChart').getContext('2d');
        
        // Create animated radar chart data
        const data = {
            labels: ['JavaScript', 'Python', 'React', 'Node.js', 'Database', 'UI/UX'],
            datasets: [{
                label: 'Skills Proficiency',
                data: [0, 0, 0, 0, 0, 0], // Start with zeros
                borderColor: '#00ffff',
                backgroundColor: 'rgba(0, 255, 255, 0.2)',
                borderWidth: 3,
                pointBackgroundColor: '#00ffff',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }, {
                label: 'Experience Level',
                data: [0, 0, 0, 0, 0, 0],
                borderColor: '#ff00ff',
                backgroundColor: 'rgba(255, 0, 255, 0.2)',
                borderWidth: 3,
                pointBackgroundColor: '#ff00ff',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        };

        const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff',
                        font: {
                            family: 'Courier New',
                            size: 12
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: '#888888',
                        font: {
                            family: 'Courier New',
                            size: 10
                        },
                        stepSize: 20
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    pointLabels: {
                        color: '#ffffff',
                        font: {
                            family: 'Courier New',
                            size: 11
                        }
                    }
                }
            },
            animation: {
                duration: 2500,
                easing: 'easeOutBounce'
            }
        };

        this.chart = new Chart(ctx, {
            type: 'radar',
            data: data,
            options: options
        });

        // Animate data points with staggered timing
        setTimeout(() => {
            this.chart.data.datasets[0].data = [90, 85, 88, 82, 75, 80];
            this.chart.data.datasets[1].data = [85, 80, 85, 78, 82, 75];
            this.chart.update('active');
        }, 500);
    }

    animateStats() {
        this.animateCounter('stat1', 0, 42, 2000, '');
        this.animateCounter('stat2', 0, 98, 2000, '%');
        this.animateCounter('stat3', 0, 15, 2000, '');
    }

    animateCounter(elementId, start, end, duration, suffix = '') {
        const element = document.getElementById(elementId);
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * this.easeOutQuart(progress));
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    showFinalScreen() {
        const splitContainer = document.getElementById('split-container');
        const finalScreen = document.getElementById('final-screen');
        
        // Fade out split screen
        splitContainer.style.opacity = '0';
        splitContainer.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            finalScreen.classList.add('active');
            this.setupFinalScreenInteractions();
        }, 1000);
    }

    setupFinalScreenInteractions() {
        const portfolioText = document.getElementById('portfolio-text');
        
        // Add glitch effect to portfolio text
        this.addGlitchEffect(portfolioText);
        
        // Add click anywhere to restart (optional)
        document.addEventListener('click', (e) => {
            if (e.target.closest('.final-screen')) {
                setTimeout(() => this.restartAnimation(), 2000);
            }
        });
    }

    addGlitchEffect(element) {
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance every interval
                element.style.textShadow = `
                    ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #ff00ff,
                    ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #00ffff,
                    ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 #ffff00
                `;
                
                setTimeout(() => {
                    element.style.textShadow = '0 0 30px rgba(0, 255, 255, 0.5)';
                }, 100);
            }
        }, 2000);
    }



    restartAnimation() {
        // Reset all elements to initial state
        const introScreen = document.getElementById('intro-screen');
        const splitContainer = document.getElementById('split-container');
        const finalScreen = document.getElementById('final-screen');
        const typingContainer = document.getElementById('typing-container');
        const cursor = document.getElementById('cursor');
        
        // Reset intro screen
        introScreen.classList.remove('fade-out');
        introScreen.style.opacity = '1';
        
        // Reset split container
        splitContainer.classList.remove('active');
        splitContainer.style.opacity = '0';
        splitContainer.style.transform = 'scale(0.9)';
        
        // Reset final screen
        finalScreen.classList.remove('active');
        finalScreen.style.opacity = '0';
        finalScreen.style.transform = 'scale(1.1)';
        
        // Clear typing container
        typingContainer.innerHTML = '';
        cursor.style.display = 'inline-block';
        
        // Reset stats
        document.getElementById('stat1').textContent = '0';
        document.getElementById('stat2').textContent = '0%';
        document.getElementById('stat3').textContent = '0';
        
        // Destroy and recreate chart
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
        
        // Restart the sequence
        setTimeout(() => this.startSequence(), 1000);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Particle system for background
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.init();
    }

    init() {
        // Create canvas for particles
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        this.canvas.style.opacity = '0.3';
        
        document.body.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
        
        // Create initial particles
        for (let i = 0; i < 50; i++) {
            this.particles.push(this.createParticle());
        }
        
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 3 + 1,
            color: ['#00ffff', '#ff00ff', '#ffff00', '#00ff00'][Math.floor(Math.random() * 4)],
            alpha: Math.random() * 0.5 + 0.2
        };
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around screen
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.save();
            this.ctx.globalAlpha = particle.alpha;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
            
            // Draw connections to nearby particles
            this.particles.forEach((otherParticle, otherIndex) => {
                if (index !== otherIndex) {
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        this.ctx.save();
                        this.ctx.globalAlpha = 0.1 * (1 - distance / 100);
                        this.ctx.strokeStyle = particle.color;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.beginPath();
                        this.ctx.moveTo(particle.x, particle.y);
                        this.ctx.lineTo(otherParticle.x, otherParticle.y);
                        this.ctx.stroke();
                        this.ctx.restore();
                    }
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioAnimation();
    new ParticleSystem();
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Add subtle glow effect around cursor area
        const glowElements = document.querySelectorAll('.terminal, .chart-container');
        glowElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distance = Math.sqrt(Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2));
            
            if (distance < 200) {
                const intensity = 1 - (distance / 200);
                element.style.boxShadow = `0 20px 40px rgba(0, 255, 255, ${0.3 + intensity * 0.2})`;
            }
        });
    }
});

// Add sound effects (optional - requires audio files)
class SoundManager {
    constructor() {
        this.sounds = {};
        this.enabled = false; // Set to true if you add audio files
    }

    loadSound(name, src) {
        if (this.enabled) {
            this.sounds[name] = new Audio(src);
            this.sounds[name].volume = 0.3;
        }
    }

    play(name) {
        if (this.enabled && this.sounds[name]) {
            this.sounds[name].currentTime = 0;
            this.sounds[name].play().catch(() => {
                // Ignore audio play errors
            });
        }
    }
}

// Export for potential use in other modules
window.PortfolioAnimation = PortfolioAnimation;