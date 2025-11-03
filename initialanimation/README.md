# Split-Screen Typing Reveal + Data Visualization Morph

A stunning animated portfolio intro featuring split-screen layout with terminal typing animation and data visualization morphing effects.

## Features

✨ **Multi-stage Animation Sequence:**
- Dark screen fade-in with gradient text
- Split-screen layout with smooth transitions
- Terminal typing animation with realistic command simulation
- Animated data visualization with Chart.js
- Counter animations for statistics
- Final portfolio title reveal with glitch effects
- Interactive particle background system

🎨 **Visual Effects:**
- Gradient text animations
- Glowing borders and shadows
- Particle system background
- Responsive design for mobile devices
- Smooth easing transitions
- Mouse interaction effects

📱 **Responsive Design:**
- Mobile-friendly split-screen layout
- Adaptive font sizes
- Touch-friendly interactions

## Files Structure

```
initialanimation/
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Animation logic and interactions
└── README.md           # This file
```

## How to Use

1. **Open the animation:**
   - Simply open `index.html` in any modern web browser
   - The animation will start automatically

2. **Customization Options:**

   ### Terminal Commands
   Edit the `commands` array in `script.js` (line ~46):
   ```javascript
   const commands = [
       '> $ npm start',
       '> Launching Web App...',
       // Add your own commands here
   ];
   ```

   ### Portfolio Name
   Change "LACHU'S PORTFOLIO" in `index.html` (line ~73):
   ```html
   <h1 id="portfolio-text" class="portfolio-text">YOUR NAME'S PORTFOLIO</h1>
   ```

   ### Statistics
   Modify the stats animation in `script.js` (lines ~152-154):
   ```javascript
   this.animateCounter('stat1', 0, 42, 2000, ''); // Projects count
   this.animateCounter('stat2', 0, 98, 2000, '%'); // Success rate
   this.animateCounter('stat3', 0, 15, 2000, ''); // Technologies count
   ```

   ### Chart Data
   Customize the chart data in `script.js` (lines ~109-115):
   ```javascript
   this.chart.data.datasets[0].data = [65, 75, 80, 85, 90, 95]; // Performance data
   this.chart.data.datasets[1].data = [70, 72, 78, 82, 88, 92]; // Quality data
   ```

   ### Colors
   Change the color scheme in `style.css` by modifying CSS custom properties:
   - Primary cyan: `#00ffff`
   - Secondary magenta: `#ff00ff` 
   - Accent yellow: `#ffff00`
   - Success green: `#00ff00`

   ### Timing
   Adjust animation timing in `script.js` `startSequence()` method:
   ```javascript
   setTimeout(() => this.startTyping(), 1500);      // Typing start delay
   setTimeout(() => this.startChartAnimation(), 2500); // Chart start delay
   setTimeout(() => this.showFinalScreen(), 8000);     // Final screen delay
   ```

## Technical Details

### Dependencies
- **Chart.js** (loaded via CDN) - For data visualization
- No other external dependencies required

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance
- Optimized animations using `requestAnimationFrame`
- Hardware-accelerated CSS transforms
- Efficient particle system
- Responsive canvas rendering

## Animation Sequence

1. **Intro (0-3s):** "Crafting Code + Decoding Data" with typewriter effect
2. **Split Screen (3-4s):** Fade to split-screen layout
3. **Terminal (4-7s):** Typing animation with commands
4. **Chart (5-8s):** Data visualization with smooth curves
5. **Stats (6-8s):** Counter animations for key metrics
6. **Final (8s+):** Portfolio title with enter button

## Customization Guide

### Adding Your Own Branding

1. **Replace the title text** in both HTML and update the CSS animations
2. **Modify the terminal commands** to reflect your tech stack
3. **Update statistics** to match your actual project metrics
4. **Change color scheme** by updating CSS variables
5. **Add your own background** by modifying the particle system

### Integration with Portfolio Site

The "Enter Portfolio" button currently restarts the animation. To integrate with your actual portfolio:

1. Replace the `enterPortfolio()` method in `script.js`
2. Add redirect logic or show your main portfolio content
3. Consider adding a loading state for smooth transition

### Adding Sound Effects

Uncomment and implement the `SoundManager` class:
1. Add audio files to your project
2. Load sounds in the constructor
3. Enable sound by setting `this.enabled = true`
4. Call sound effects at appropriate animation points

## License

Feel free to use this animation for your personal or commercial projects. Attribution appreciated but not required.

## Support

For questions or customization help, feel free to modify the code according to your needs. The code is well-commented and modular for easy customization.

---

**Enjoy your stunning portfolio intro! 🚀**