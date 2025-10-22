# Testing Touch Controls

## How to Test on Desktop

### Using Chrome DevTools:
1. Open the game in Chrome: http://localhost:5173
2. Press `F12` to open DevTools
3. Click the "Toggle device toolbar" icon (or press `Ctrl+Shift+M`)
4. Select a mobile device from the dropdown (e.g., iPhone 12 Pro)
5. Now you can use your mouse to simulate touch:
   - **Click and drag** to swipe (move the ball)
   - **Quick click** to tap (jump)

### Using Firefox:
1. Open the game in Firefox: http://localhost:5173
2. Press `F12` to open Developer Tools
3. Click the "Responsive Design Mode" icon (or press `Ctrl+Shift+M`)
4. Select a mobile device preset
5. Test touch controls with mouse

## How to Test on Mobile Device

### Option 1: Same Network
1. Find your computer's local IP address (shown in terminal as Network: http://10.57.209.145:5173/)
2. Open that URL on your mobile device's browser
3. Test the touch controls:
   - Swipe up/down/left/right to move
   - Tap to jump

### Option 2: USB Debugging (Android)
1. Enable USB debugging on your Android device
2. Connect via USB
3. Use Chrome's remote debugging feature
4. Navigate to the local URL

## What to Look For

### Visual Feedback:
- A hint should appear for 5 seconds showing "🎮 Touch Controls - Swipe to move • Tap to jump"

### Movement:
- **Swipe Up** → Ball moves forward (away from camera)
- **Swipe Down** → Ball moves backward (toward camera)
- **Swipe Left** → Ball moves left
- **Swipe Right** → Ball moves right

### Jump:
- **Quick Tap** → Ball jumps

### Continuous Movement:
- Hold your finger and drag to keep moving in that direction
- Release to stop moving

## Troubleshooting

### If touch controls don't work:
1. Check browser console for errors (F12)
2. Make sure you're in game (not on main menu)
3. Try refreshing the page
4. Verify the game started successfully

### If movement feels wrong:
- The minimum swipe distance is 30 pixels
- Adjust this in `TouchControls.jsx` line 31 if needed

### Debug Mode:
Add console.log statements in `TouchControls.jsx` to see touch events:
- Line 36: `console.log('Touch start', touchStartX, touchStartY);`
- Line 79: `console.log('Direction:', direction);`
- Line 92: `console.log('Jump!');`

## Current Implementation Status

✅ Touch controls are now properly integrated
✅ Works alongside keyboard controls
✅ State management via Zustand store
✅ Visual hint for mobile users
✅ Swipe detection for all 4 directions
✅ Tap detection for jump
