# Beautiful Web-Based Screensaver

A stunning, fully responsive screensaver application that works seamlessly on desktop, tablet, and mobile devices. Built with vanilla HTML, CSS, and JavaScript - no dependencies required!

## Features

### Six Stunning Visual Effects

1. **Particles** - Colorful particles that move and connect with each other
2. **Waves** - Mesmerizing sine wave animations with beautiful gradients
3. **Starfield** - Journey through space with a 3D starfield effect
4. **Plasma** - Psychedelic plasma effect with flowing colors
5. **Matrix** - Classic Matrix-style digital rain
6. **Fireworks** - Explosive fireworks display with realistic physics

### Interactive Controls

- **Play/Pause Button** - Pause and resume animations
- **Effect Selector** - Switch between different visual effects
- **Fullscreen Mode** - Enjoy immersive fullscreen experience
- **Keyboard Shortcuts**:
  - `Space` - Toggle play/pause
  - `F` - Toggle fullscreen

### Responsive Design

- Fully responsive layout that adapts to any screen size
- Optimized performance for mobile devices
- Touch-friendly controls
- Automatic canvas resizing

### User Interface

- Beautiful gradient buttons with hover effects
- Semi-transparent control panel that appears on hover
- Real-time clock display
- Current effect name indicator
- Smooth transitions and animations

## Usage

### Quick Start

Simply open `screensaver.html` in any modern web browser:

```bash
# Using a local server (recommended)
python -m http.server 8000
# Then visit: http://localhost:8000/screensaver.html

# Or just open the file directly
open screensaver.html  # macOS
start screensaver.html # Windows
xdg-open screensaver.html # Linux
```

### File Structure

```
screensaver.html        # Main HTML file
screensaver-styles.css  # Stylesheet with responsive design
screensaver-script.js   # JavaScript with all animation effects
```

### Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)
- Opera (v76+)
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)

## Customization

### Adding Custom Effects

To add your own visual effect, edit `screensaver-script.js`:

1. Add a new button in `screensaver.html`:
```html
<button class="effect-btn" data-effect="myeffect">My Effect</button>
```

2. Create initialization method:
```javascript
initMyEffect() {
    // Initialize your effect variables
}
```

3. Create animation method:
```javascript
animateMyEffect() {
    // Your animation logic here
}
```

4. Add cases to the switch statements in `startEffect()` and `animate()` methods.

### Customizing Colors

Edit the gradient colors in `screensaver-styles.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Performance Tuning

Adjust particle counts and quality in `screensaver-script.js`:

```javascript
// Reduce particle count for better performance on mobile
const particleCount = Math.min(150, Math.floor((this.canvas.width * this.canvas.height) / 15000));
```

## Technical Details

### Canvas-Based Rendering

All effects use the HTML5 Canvas API for smooth, hardware-accelerated graphics.

### requestAnimationFrame

Utilizes `requestAnimationFrame` for optimal performance and battery efficiency.

### Responsive Breakpoints

- Desktop: > 768px
- Tablet: 481px - 768px
- Mobile: ≤ 480px
- Landscape mode optimization for devices with height < 500px

### Performance Optimizations

- Efficient particle systems with distance-based culling
- Trail effects using alpha compositing instead of clearing canvas
- Adaptive particle counts based on screen size
- Debounced resize handlers

## Tips

1. **Best Experience**: Use fullscreen mode for the most immersive experience
2. **Mobile Users**: Controls are always slightly visible on mobile for easy access
3. **Battery Saving**: Pause the animation when not actively viewing to save battery
4. **Multiple Monitors**: Works great on large displays and ultra-wide monitors

## Credits

Created with love using vanilla JavaScript, HTML5 Canvas, and CSS3.

## License

Free to use and modify for personal and commercial projects.
