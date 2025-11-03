// Code Compilation Animation Controller
class PortfolioAnimation {
    constructor() {
        this.compilationSteps = [
            'Starting compilation...',
            'Parsing source files...',
            'Resolving dependencies...',
            'Optimizing components...',
            'Building portfolio bundle...',
            'Running final checks...',
            'Compilation successful!'
        ];
        this.currentStep = 0;
        this.init();
    }

    init() {
        // Hide main content initially
        this.hideMainContent();
        // Start the animation sequence
        setTimeout(() => this.startSequence(), 1000);
    }

    hideMainContent() {
        const mainContent = document.querySelectorAll('nav, section, footer');
        mainContent.forEach(element => {
            element.style.opacity = '0';
            element.style.visibility = 'hidden';
        });
        document.body.style.overflow = 'hidden';
    }

    showMainContent() {
        const mainContent = document.querySelectorAll('nav, section, footer');
        mainContent.forEach(element => {
            element.style.transition = 'opacity 1s ease, visibility 1s ease';
            element.style.opacity = '1';
            element.style.visibility = 'visible';
        });
        document.body.style.overflow = 'auto';
    }

    async startSequence() {
        try {
            // Wait for code lines to appear, then start compilation
            setTimeout(async () => {
                await this.startCompilation();
                
                // Complete and show portfolio
                setTimeout(() => {
                    this.completeAnimation();
                }, 1500);
            }, 4500); // Wait for all code lines to appear
        } catch (error) {
            console.error('Animation error:', error);
            this.completeAnimation(); // Fallback to show main content
        }
    }

    async startCompilation() {
        const statusText = document.getElementById('compile-status');
        const percentage = document.getElementById('compile-percentage');
        const progressFill = document.getElementById('progress-fill');
        
        if (!statusText || !percentage || !progressFill) {
            console.warn('Compilation elements not found');
            return Promise.resolve();
        }

        return new Promise((resolve) => {
            let progress = 0;
            let stepIndex = -1; // Start at -1 so first message (index 0) will show
            
            // Show first message immediately
            this.typeText(statusText, this.compilationSteps[0]);
            stepIndex = 0;
            
            const updateCompilation = () => {
                // Update progress with smaller, more consistent increments
                const increment = Math.random() * 8 + 6; // 6-14% increments (more consistent)
                progress = Math.min(progress + increment, 100);
                
                // Update progress bar and percentage
                progressFill.style.width = `${progress}%`;
                percentage.textContent = `${Math.floor(progress)}%`;
                
                // Update status text based on progress
                const statusProgress = (progress / 100) * (this.compilationSteps.length - 1);
                const newStepIndex = Math.floor(statusProgress);
                
                if (newStepIndex !== stepIndex && newStepIndex < this.compilationSteps.length) {
                    stepIndex = newStepIndex;
                    this.typeText(statusText, this.compilationSteps[stepIndex]);
                }
                
                if (progress < 100) {
                    // Varying speed - slower at end for dramatic effect
                    const delay = progress > 80 ? 350 : 180;
                    setTimeout(updateCompilation, delay);
                } else {
                    // Final completion - show the last message from array
                    setTimeout(() => {
                        if (stepIndex < this.compilationSteps.length - 1) {
                            this.typeText(statusText, this.compilationSteps[this.compilationSteps.length - 1]);
                        }
                        percentage.textContent = '100%';
                        
                        // Add success glow effect
                        progressFill.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.8)';
                        
                        resolve();
                    }, 500);
                }
            };
            
            // Start compilation progress after a short delay
            setTimeout(updateCompilation, 400);
        });
    }

    typeText(element, text) {
        element.textContent = '';
        let i = 0;
        
        const typeChar = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeChar, 30);
            }
        };
        
        typeChar();
    }
    




    showLoadingScreen() {
        const terminalScreen = document.getElementById('terminal-screen');
        const loadingScreen = document.getElementById('loading-screen');
        
        if (terminalScreen && loadingScreen) {
            terminalScreen.classList.add('fade-out');
            
            setTimeout(() => {
                loadingScreen.classList.add('active');
            }, 500);
        }
    }

    setupFinalScreenInteractions() {
        const portfolioText = document.getElementById('portfolio-text');
        
        if (portfolioText) {
            // Add subtle glitch effect to portfolio text
            this.addGlitchEffect(portfolioText);
        }
    }

    addGlitchEffect(element) {
        setInterval(() => {
            if (Math.random() < 0.05) { // 5% chance every interval
                element.style.textShadow = `
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #ff6b9d,
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #8a2be2,
                    ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #7c3aed
                `;
                
                setTimeout(() => {
                    element.style.textShadow = '0 0 40px rgba(138, 43, 226, 0.6)';
                }, 100);
            }
        }, 3000);
    }

    completeAnimation() {
        const loader = document.getElementById('initial-loader');
        
        if (loader) {
            loader.classList.add('fade-out');
            
            setTimeout(() => {
                loader.remove();
                this.showMainContent();
            }, 1000);
        } else {
            this.showMainContent();
        }
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}



// Initialize animation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioAnimation();
});

// Export for potential use in other modules
if (typeof window !== 'undefined') {
    window.PortfolioAnimation = PortfolioAnimation;
}