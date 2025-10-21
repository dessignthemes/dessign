# Calorie Tracker App

A simple, beautiful web-based calorie tracking application to help you monitor your daily food intake.

## Features

- Set daily calorie goals
- Add food items with their calorie counts
- Track total calories consumed
- Visual progress bar showing your progress toward your daily goal
- See remaining calories at a glance
- Automatic daily reset (food items from previous days are cleared)
- Persistent storage using browser's localStorage
- Responsive design that works on desktop and mobile

## How to Use

1. Open `index.html` in your web browser
2. Set your daily calorie goal in the top section
3. Add food items with their calorie counts
4. Monitor your progress throughout the day
5. Delete individual items or clear all at once

## Features in Detail

### Daily Goal Setting
- Enter your target calorie intake for the day
- The app remembers your goal across sessions

### Food Logging
- Add any food item with its calorie count
- Items are displayed in reverse chronological order (newest first)
- Each item can be deleted individually

### Progress Tracking
- Real-time display of:
  - Your daily goal
  - Total calories consumed
  - Remaining calories
- Visual progress bar changes color:
  - Purple: On track (< 80% of goal)
  - Yellow: Getting close (80-100% of goal)
  - Red: Over goal (> 100%)

### Smart Features
- Automatically clears food items from previous days
- Data persists in your browser's local storage
- Responsive design works on all screen sizes
- Keyboard support (press Enter to submit)

## Technology Stack

- HTML5
- CSS3 (with modern gradients and animations)
- Vanilla JavaScript (ES6+)
- localStorage API for data persistence

## Browser Support

Works in all modern browsers that support:
- ES6 JavaScript features
- localStorage API
- CSS Grid and Flexbox

Enjoy tracking your calories!
