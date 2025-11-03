

    function initStoryboardAnimation(loader, elementsToReveal) {
        let loaderCompleted = false;

        // Configurable timings with optional multiplier via query params
        const params = new URLSearchParams(location.search);
        const speedMultiplier = parseFloat(params.get('loaderMultiplier') || '1');
        const debugMode = params.get('loaderDebug') === '1';
        
        const storyConfig = {
            frame1Duration: 1000, // 1.0s
            frame2Duration: 1500, // 1.5s
            frame3Duration: 1500, // 1.5s
            frame4Duration: 5000, // 5.0s - Very long time for title
            frame5Duration: 1000, // 1.0s
        };

        // Apply speed multiplier from URL params if present
        Object.keys(storyConfig).forEach(key => {
            storyConfig[key] = Math.round(storyConfig[key] * speedMultiplier);
        });

        // Debug overlay for timeline events
        const debug = (function() {
            let debugContainer = null;
            const enabled = new URLSearchParams(window.location.search).has('loaderDebug');
            
            if (enabled) {
                debugContainer = document.createElement('div');
                debugContainer.style.cssText = `
                    position: fixed;
                    bottom: 10px;
                    left: 10px;
                    background: rgba(0,0,0,0.7);
                    color: #0f0;
                    padding: 10px;
                    border-radius: 5px;
                    font-family: monospace;
                    font-size: 12px;
                    z-index: 10000;
                    max-height: 200px;
                    overflow-y: auto;
                `;
                document.body.appendChild(debugContainer);
            }

            const startTime = performance.now();

            return {
                log: function(message) {
                    const timestamp = ((performance.now() - startTime) / 1000).toFixed(2);
                    const logMessage = `[${timestamp}s] ${message}`;
                    if (enabled) {
                        console.log(logMessage);
                        debugContainer.innerHTML += logMessage + '<br>';
                        debugContainer.scrollTop = debugContainer.scrollHeight;
                    }
                },
                destroy: function() {
                    if (enabled && debugContainer) {
                        setTimeout(() => {
                           if(debugContainer.parentNode) {
                               debugContainer.parentNode.removeChild(debugContainer);
                           }
                        }, 5000); // Keep logs for 5s after loader finishes
                    }
                }
            };
        })();

        debug.log('Storyboard animation script started.');

        // Clear existing loader content and set up storyboard background
        loader.innerHTML = '';
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1a1a2e, #16213e, #0f3460);
            z-index: 9999;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        // Create the storyboard container
        const storyboard = createStoryboardContainer();
        loader.appendChild(storyboard);
        
        // Start the 5-frame sequence
        runAnimationSequence(storyboard);

        function createStoryboardContainer() {
            const container = document.createElement('div');
            container.className = 'storyboard-container';
            container.style.cssText = `
                position: relative;
                width: 100%;
                height: 100%;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
            `;
            return container;
        }

        function delay(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        async function runAnimationSequence(container) {
            debug.log('Starting animation sequence with async/await.');

            // Frame 1
            startFrame1(container);
            await delay(storyConfig.frame1Duration);
            debug.log('Frame 1 finished.');

            // Frame 2
            startFrame2(container);
            await delay(storyConfig.frame2Duration);
            debug.log('Frame 2 finished.');

            // Frame 3
            startFrame3(container);
            await delay(storyConfig.frame3Duration);
            debug.log('Frame 3 finished.');

            // Frame 4
            startFrame4(container);
            await delay(storyConfig.frame4Duration);
            debug.log('Frame 4 finished.');

            // Frame 5
            startFrame5(container);
            await delay(storyConfig.frame5Duration);
            debug.log('Frame 5 finished.');

            // Completion
            debug.log('All frames complete. Calling completeStoryboard.');
            completeStoryboard();
        }

        function startFrame1(container) {
            debug.log('Frame 1: Data Influx');
            const numPoints = 30;
            const area = { top: 20, left: 10, width: 80, height: 60 }; // in %
            const hexChars = ['0', '1', 'A', 'F', '7', 'C', 'E', '9', 'X', 'B'];
            
            // Clear previous content
            container.innerHTML = '';
            
            // Create data points streaming in chaotically
            for (let i = 0; i < numPoints; i++) {
                const point = document.createElement('div');
                point.textContent = hexChars[Math.floor(Math.random() * hexChars.length)];
                point.className = 'data-point';
                point.style.cssText = `
                    position: absolute;
                    color: #64ffda;
                    font-family: 'Courier New', monospace;
                    font-size: ${Math.random() * 12 + 10}px;
                    font-weight: bold;
                    opacity: 0.9;
                    text-shadow: 0 0 15px #64ffda, 0 0 30px #64ffda;
                    pointer-events: none;
                    z-index: 10;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;
                
                // Random starting position within defined area
                point.style.left = Math.random() * area.width + area.left + '%';
                point.style.top = Math.random() * area.height + area.top + '%';
                
                container.appendChild(point);
                
                // Animate to center with staggered timing
                setTimeout(() => {
                    point.style.transition = `all ${Math.random() * 0.6 + 0.4}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
                    point.style.left = (40 + Math.random() * 20) + '%';
                    point.style.top = (40 + Math.random() * 20) + '%';
                }, i * 12);
            }
        }

        function startFrame2(container) {
            debug.log('Frame 2: Drawing analysis lines.');
            const points = Array.from(container.getElementsByClassName('data-point'));
            if (points.length === 0) {
                debug.log('ERROR: No data points found for Frame 2.');
                return;
            }

            // Slow down data points and start connecting them
            points.forEach((point, index) => {
                point.style.transition = 'all 0.8s ease-in-out';
                point.style.transform = 'scale(0.8)';
                
                // Create connection lines between nearby points
                if (index > 0 && Math.random() > 0.6) {
                    const line = document.createElement('div');
                    line.style.cssText = `
                        position: absolute;
                        width: 2px;
                        height: ${Math.random() * 80 + 20}px;
                        background: linear-gradient(to bottom, #64ffda, transparent);
                        left: ${45 + Math.random() * 10}%;
                        top: ${45 + Math.random() * 10}%;
                        transform-origin: top;
                        transform: rotate(${Math.random() * 360}deg) scaleY(0);
                        animation: lineGrow 0.6s ease-out ${Math.random() * 0.4}s forwards;
                        opacity: 0.6;
                    `;
                    container.appendChild(line);
                }
            });
            
            // Brief chart materialization
            setTimeout(() => {
                const chart = document.createElement('div');
                chart.style.cssText = `
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%) scale(0);
                    width: 120px;
                    height: 80px;
                    border: 2px solid #64ffda;
                    border-radius: 8px;
                    background: rgba(100, 255, 218, 0.1);
                    transition: all 0.5s ease;
                    opacity: 0.8;
                `;
                container.appendChild(chart);
                
                setTimeout(() => {
                    chart.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 50);
                
                setTimeout(() => {
                    chart.style.transform = 'translate(-50%, -50%) scale(0)';
                    chart.style.opacity = '0';
                }, 600);
            }, 200);
        }

        function startFrame3(container) {
            debug.log('Frame 3: Building structure.');
            const lines = Array.from(container.getElementsByClassName('connecting-line'));
            if (lines.length === 0) {
                debug.log('WARNING: No lines found for Frame 3.');
            }

            // Transform data points into wireframe structure
            const points = Array.from(container.getElementsByClassName('data-point'));
            points.forEach((point, index) => {
                point.style.transition = 'all 1s ease-in-out';
                
                // Arrange points into website structure
                if (index < 10) { // Header
                    point.style.left = (10 + (index * 8)) + '%';
                    point.style.top = '20%';
                } else if (index < 35) { // Main content grid
                    const row = Math.floor((index - 10) / 5);
                    const col = (index - 10) % 5;
                    point.style.left = (20 + col * 12) + '%';
                    point.style.top = (35 + row * 8) + '%';
                } else { // Footer
                    point.style.left = (15 + ((index - 35) * 6)) + '%';
                    point.style.top = '75%';
                }
                
                point.style.color = '#ffffff';
                point.textContent = '•';
            });
            
            // Create wireframe lines
            setTimeout(() => {
                // Header line
                const headerLine = document.createElement('div');
                headerLine.style.cssText = `
                    position: absolute;
                    left: 10%;
                    top: 20%;
                    width: 80%;
                    height: 2px;
                    background: linear-gradient(to right, transparent, #ffffff, transparent);
                    animation: lineDrawH 0.8s ease-out forwards;
                `;
                container.appendChild(headerLine);
                
                // Vertical structure lines
                ['25%', '75%'].forEach((left, i) => {
                    const vLine = document.createElement('div');
                    vLine.style.cssText = `
                        position: absolute;
                        left: ${left};
                        top: 25%;
                        width: 2px;
                        height: 45%;
                        background: linear-gradient(to bottom, #ffffff, transparent);
                        animation: lineDrawV 0.8s ease-out ${i * 0.2}s forwards;
                        transform-origin: top;
                        transform: scaleY(0);
                    `;
                    container.appendChild(vLine);
                });
            }, 300);
        }

        function startFrame4(container) {
            debug.log('Frame 4: Displaying title.');
            // Add flowing color/light fill
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: absolute;
                top: 20%;
                left: 10%;
                width: 80%;
                height: 55%;
                background: linear-gradient(45deg, 
                    rgba(100, 255, 218, 0.1), 
                    rgba(0, 150, 255, 0.1), 
                    rgba(100, 255, 218, 0.05));
                border-radius: 8px;
                opacity: 0;
                animation: fillGlow 1s ease-out forwards;
            `;
            container.appendChild(overlay);
            
            // Materialize name and title immediately during animation
            const nameTitle = document.createElement('div');
            nameTitle.className = 'portfolio-title-display';
            nameTitle.style.cssText = `
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                text-align: center;
                z-index: 50;
                opacity: 0;
            `;
            
            const titleText = document.createElement('h1');
            titleText.textContent = "LACHU'S PORTFOLIO";
            titleText.style.cssText = `
                margin: 0; 
                font-size: clamp(2rem, 5vw, 3rem); 
                font-weight: 600; 
                color: #64ffda; 
                text-shadow: 0 0 15px #64ffda;
                letter-spacing: 2px;
                font-family: 'Poppins', sans-serif;
            `;
            
            const subtitleText = document.createElement('p');
            subtitleText.textContent = "Web Developer & Data Analyst";
            subtitleText.style.cssText = `
                margin: 1rem 0 0; 
                font-size: clamp(1rem, 2.5vw, 1.3rem); 
                color: #ffffff; 
                font-weight: 400; 
                text-shadow: 0 0 8px rgba(255,255,255,0.5);
                letter-spacing: 1px;
                font-family: 'Poppins', sans-serif;
                opacity: 0.9;
            `;
            
            nameTitle.appendChild(titleText);
            nameTitle.appendChild(subtitleText);
            container.appendChild(nameTitle);
            
            // Immediately show the title
            setTimeout(() => {
                debug.log('Frame 4: Fading in title text.');
                nameTitle.style.transition = 'all 0.8s ease-out';
                nameTitle.style.opacity = '1';
                nameTitle.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 100);
            
            // Add loading dots animation after text appears
            setTimeout(() => {
                debug.log('Frame 4: Adding loading dots.');
                const loadingDots = document.createElement('div');
                loadingDots.style.cssText = `
                    position: absolute;
                    left: 50%;
                    top: 65%;
                    transform: translateX(-50%);
                    font-size: 1.5rem;
                    color: #64ffda;
                    z-index: 51;
                    text-shadow: 0 0 10px #64ffda;
                    opacity: 0;
                `;
                loadingDots.innerHTML = `
                    <span style="animation: dotPulse 1.5s infinite 0s;">•</span>
                    <span style="animation: dotPulse 1.5s infinite 0.5s;">•</span>
                    <span style="animation: dotPulse 1.5s infinite 1s;">•</span>
                `;
                container.appendChild(loadingDots);
                
                // Fade in dots
                setTimeout(() => {
                    loadingDots.style.transition = 'opacity 0.5s ease-out';
                    loadingDots.style.opacity = '1';
                }, 100);
                
                // Store reference to remove later
                nameTitle.loadingDots = loadingDots;
            }, 800);
            
            // Store reference to remove later
            container.titleElement = nameTitle;
        }

        function startFrame5(container) {
            debug.log('Frame 5: Starting transition out.');
            // Fade out all elements except the title
            Array.from(container.children).forEach(child => {
                if (child !== container.titleElement && child !== container.titleElement.loadingDots) {
                    child.style.transition = 'opacity 0.3s ease-out';
                    child.style.opacity = '0';
                }
            });

            // After a short delay, fade out the title and dots
            setTimeout(() => {
                debug.log('Frame 5: Fading out title.');
                if (container.titleElement) {
                    container.titleElement.style.transition = 'opacity 0.5s ease-out';
                    container.titleElement.style.opacity = '0';
                    if (container.titleElement.loadingDots) {
                        container.titleElement.loadingDots.style.transition = 'opacity 0.5s ease-out';
                        container.titleElement.loadingDots.style.opacity = '0';
                    }
                }
            }, storyConfig.frame5Duration - 1000); // Start fading title 1s before end
        }

        function completeStoryboard() {
            debug.log('CompleteStoryboard function called.');
            if (loader) {
                loader.style.transition = 'opacity 0.5s ease-out';
                loader.style.opacity = '0';
                setTimeout(() => {
                    if (loader.parentNode) {
                        loader.parentNode.removeChild(loader);
                    }
                    // Reveal the main content now that the loader is gone
                    document.body.style.overflow = 'auto';
                    allButLoader.forEach(el => {
                        el.style.opacity = '1';
                    });
                    debug.log('Loader removed from DOM and content revealed.');
                    debug.destroy();
                }, 500); // Wait for fade out
            } else {
                debug.log('ERROR: Loader element not found in completeStoryboard.');
                debug.destroy();
            }
        }
    }
})();

// Main JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScrolling();
    initScrollAnimations();
    initSkillBars();
    initInfographicAnimations();
    initContactForm();
    // Email link now uses direct Gmail compose URL (no initEmailLinks needed)
    
    // Set active navigation link based on scroll position
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
    
    // (Removed obsolete email debug listener — email now opens Gmail compose directly.)
});

// Email validation helper function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Choose appropriate icon based on type
    let icon = 'info-circle';
    let backgroundColor = '#3498db';
    
    switch(type) {
        case 'success':
            icon = 'check-circle';
            backgroundColor = '#27ae60';
            break;
        case 'error':
            icon = 'exclamation-triangle';
            backgroundColor = '#e74c3c';
            break;
        case 'warning':
            icon = 'exclamation-circle';
            backgroundColor = '#f39c12';
            break;
        default:
            icon = 'info-circle';
            backgroundColor = '#3498db';
    }
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: backgroundColor,
        color: 'white',
        padding: '15px 20px',
        borderRadius: '10px',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        maxWidth: '400px',
        animation: 'slideInRight 0.3s ease',
        fontSize: '14px',
        lineHeight: '1.4'
    });
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = 'background: none; border: none; color: white; font-size: 18px; cursor: pointer; margin-left: 10px; padding: 0; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center;';
    closeBtn.addEventListener('click', () => notification.remove());
    
    // Add to document
    document.body.appendChild(notification);
    
    // Auto remove after appropriate time based on message length
    const autoRemoveTime = Math.max(3000, Math.min(8000, message.length * 100));
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, autoRemoveTime);
}
