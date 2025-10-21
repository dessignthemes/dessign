// Calorie Tracker App
class CalorieTracker {
    constructor() {
        this.dailyGoal = 0;
        this.foodItems = [];
        this.loadFromLocalStorage();
        this.initializeElements();
        this.attachEventListeners();
        this.updateDisplay();
    }

    initializeElements() {
        // Goal elements
        this.dailyGoalInput = document.getElementById('daily-goal');
        this.setGoalBtn = document.getElementById('set-goal-btn');
        this.goalValue = document.getElementById('goal-value');
        this.consumedValue = document.getElementById('consumed-value');
        this.remainingValue = document.getElementById('remaining-value');
        this.progressFill = document.getElementById('progress-fill');

        // Food elements
        this.foodNameInput = document.getElementById('food-name');
        this.foodCaloriesInput = document.getElementById('food-calories');
        this.addFoodBtn = document.getElementById('add-food-btn');
        this.foodList = document.getElementById('food-list');
        this.clearAllBtn = document.getElementById('clear-all-btn');
    }

    attachEventListeners() {
        this.setGoalBtn.addEventListener('click', () => this.setDailyGoal());
        this.addFoodBtn.addEventListener('click', () => this.addFood());
        this.clearAllBtn.addEventListener('click', () => this.clearAll());

        // Allow Enter key to submit
        this.dailyGoalInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.setDailyGoal();
        });

        this.foodNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addFood();
        });

        this.foodCaloriesInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addFood();
        });
    }

    setDailyGoal() {
        const goal = parseInt(this.dailyGoalInput.value);
        if (isNaN(goal) || goal <= 0) {
            alert('Please enter a valid calorie goal');
            return;
        }

        this.dailyGoal = goal;
        this.dailyGoalInput.value = '';
        this.saveToLocalStorage();
        this.updateDisplay();
    }

    addFood() {
        const name = this.foodNameInput.value.trim();
        const calories = parseInt(this.foodCaloriesInput.value);

        if (!name) {
            alert('Please enter a food name');
            return;
        }

        if (isNaN(calories) || calories < 0) {
            alert('Please enter valid calories');
            return;
        }

        const foodItem = {
            id: Date.now(),
            name: name,
            calories: calories,
            timestamp: new Date().toISOString()
        };

        this.foodItems.push(foodItem);
        this.foodNameInput.value = '';
        this.foodCaloriesInput.value = '';
        this.foodNameInput.focus();

        this.saveToLocalStorage();
        this.updateDisplay();
    }

    deleteFood(id) {
        this.foodItems = this.foodItems.filter(item => item.id !== id);
        this.saveToLocalStorage();
        this.updateDisplay();
    }

    clearAll() {
        if (this.foodItems.length === 0) {
            alert('No items to clear');
            return;
        }

        if (confirm('Are you sure you want to clear all food items?')) {
            this.foodItems = [];
            this.saveToLocalStorage();
            this.updateDisplay();
        }
    }

    getTotalCalories() {
        return this.foodItems.reduce((total, item) => total + item.calories, 0);
    }

    updateDisplay() {
        const totalCalories = this.getTotalCalories();
        const remaining = this.dailyGoal - totalCalories;
        const percentage = this.dailyGoal > 0 ? (totalCalories / this.dailyGoal) * 100 : 0;

        // Update stats
        this.goalValue.textContent = this.dailyGoal;
        this.consumedValue.textContent = totalCalories;
        this.remainingValue.textContent = remaining;

        // Update remaining color based on status
        if (remaining < 0) {
            this.remainingValue.style.color = '#dc3545';
        } else if (remaining < this.dailyGoal * 0.2) {
            this.remainingValue.style.color = '#ffc107';
        } else {
            this.remainingValue.style.color = '#667eea';
        }

        // Update progress bar
        const clampedPercentage = Math.min(percentage, 100);
        this.progressFill.style.width = clampedPercentage + '%';

        // Change progress bar color if over goal
        if (percentage > 100) {
            this.progressFill.style.background = 'linear-gradient(90deg, #dc3545 0%, #c82333 100%)';
        } else if (percentage > 80) {
            this.progressFill.style.background = 'linear-gradient(90deg, #ffc107 0%, #ff9800 100%)';
        } else {
            this.progressFill.style.background = 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
        }

        // Update food list
        this.renderFoodList();
    }

    renderFoodList() {
        if (this.foodItems.length === 0) {
            this.foodList.innerHTML = '<p class="empty-message">No food items added yet. Start tracking!</p>';
            return;
        }

        this.foodList.innerHTML = this.foodItems
            .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
            .map(item => `
                <div class="food-item">
                    <div class="food-info">
                        <span class="food-name">${this.escapeHtml(item.name)}</span>
                        <span class="food-calories"><strong>${item.calories}</strong> calories</span>
                    </div>
                    <button class="delete-btn" onclick="tracker.deleteFood(${item.id})">Delete</button>
                </div>
            `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToLocalStorage() {
        const data = {
            dailyGoal: this.dailyGoal,
            foodItems: this.foodItems,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem('calorieTrackerData', JSON.stringify(data));
    }

    loadFromLocalStorage() {
        const data = localStorage.getItem('calorieTrackerData');
        if (data) {
            try {
                const parsed = JSON.parse(data);
                this.dailyGoal = parsed.dailyGoal || 0;

                // Only load food items from today
                const today = new Date().toDateString();
                this.foodItems = (parsed.foodItems || []).filter(item => {
                    const itemDate = new Date(item.timestamp).toDateString();
                    return itemDate === today;
                });

                // If we filtered out items, save the updated list
                if (this.foodItems.length !== (parsed.foodItems || []).length) {
                    this.saveToLocalStorage();
                }
            } catch (error) {
                console.error('Error loading data:', error);
                this.dailyGoal = 0;
                this.foodItems = [];
            }
        }
    }
}

// Initialize the app when DOM is ready
let tracker;
document.addEventListener('DOMContentLoaded', () => {
    tracker = new CalorieTracker();
});
