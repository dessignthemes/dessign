// Habit Tracker App
class HabitTracker {
    constructor() {
        this.habits = [];
        this.daysToShow = 14; // Show last 14 days
        this.loadFromLocalStorage();
        this.initializeElements();
        this.attachEventListeners();
        this.render();
    }

    initializeElements() {
        this.habitNameInput = document.getElementById('habit-name');
        this.addHabitBtn = document.getElementById('add-habit-btn');
        this.habitsList = document.getElementById('habits-list');
        this.clearAllBtn = document.getElementById('clear-all-btn');
    }

    attachEventListeners() {
        this.addHabitBtn.addEventListener('click', () => this.addHabit());
        this.clearAllBtn.addEventListener('click', () => this.clearAll());

        // Allow Enter key to submit
        this.habitNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addHabit();
        });
    }

    addHabit() {
        const name = this.habitNameInput.value.trim();

        if (!name) {
            alert('Please enter a habit name');
            return;
        }

        const habit = {
            id: Date.now(),
            name: name,
            completedDates: [], // Array of date strings in format 'YYYY-MM-DD'
            createdAt: new Date().toISOString()
        };

        this.habits.push(habit);
        this.habitNameInput.value = '';
        this.habitNameInput.focus();

        this.saveToLocalStorage();
        this.render();
    }

    deleteHabit(id) {
        if (confirm('Are you sure you want to delete this habit?')) {
            this.habits = this.habits.filter(habit => habit.id !== id);
            this.saveToLocalStorage();
            this.render();
        }
    }

    clearAll() {
        if (this.habits.length === 0) {
            alert('No habits to clear');
            return;
        }

        if (confirm('Are you sure you want to delete all habits?')) {
            this.habits = [];
            this.saveToLocalStorage();
            this.render();
        }
    }

    toggleDay(habitId, dateStr) {
        const habit = this.habits.find(h => h.id === habitId);
        if (!habit) return;

        const index = habit.completedDates.indexOf(dateStr);
        if (index > -1) {
            // Remove the date (mark as incomplete)
            habit.completedDates.splice(index, 1);
        } else {
            // Add the date (mark as complete)
            habit.completedDates.push(dateStr);
        }

        this.saveToLocalStorage();
        this.render();
    }

    getDateString(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    getLast14Days() {
        const days = [];
        const today = new Date();

        for (let i = this.daysToShow - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            days.push({
                date: date,
                dateStr: this.getDateString(date),
                dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
                dayNum: date.getDate(),
                isToday: i === 0
            });
        }

        return days;
    }

    render() {
        if (this.habits.length === 0) {
            this.habitsList.innerHTML = '<p class="empty-message">No habits yet. Add your first habit to get started!</p>';
            return;
        }

        const days = this.getLast14Days();

        // Create header with days
        const headerHTML = `
            <div class="habits-grid">
                <div class="grid-header">
                    <div class="habit-name-header">Habit</div>
                    <div class="days-header">
                        ${days.map(day => `
                            <div class="day-label ${day.isToday ? 'today' : ''}">
                                <div class="day-name">${day.dayName}</div>
                                <div class="day-num">${day.dayNum}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="actions-header"></div>
                </div>
        `;

        // Create habit rows
        const habitsHTML = this.habits.map(habit => {
            const currentStreak = this.calculateCurrentStreak(habit);

            return `
                <div class="habit-row">
                    <div class="habit-info">
                        <div class="habit-name-display">${this.escapeHtml(habit.name)}</div>
                        ${currentStreak > 0 ? `<div class="streak-badge">${currentStreak} day${currentStreak > 1 ? 's' : ''}</div>` : ''}
                    </div>
                    <div class="habit-days">
                        ${days.map(day => {
                            const isCompleted = habit.completedDates.includes(day.dateStr);
                            return `
                                <div class="day-box ${isCompleted ? 'completed' : ''} ${day.isToday ? 'today' : ''}"
                                     onclick="tracker.toggleDay(${habit.id}, '${day.dateStr}')"
                                     title="${day.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${isCompleted ? 'Completed' : 'Not completed'}">
                                </div>
                            `;
                        }).join('')}
                    </div>
                    <div class="habit-actions">
                        <button class="delete-btn" onclick="tracker.deleteHabit(${habit.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');

        this.habitsList.innerHTML = headerHTML + habitsHTML + '</div>';
    }

    calculateCurrentStreak(habit) {
        let streak = 0;
        const today = new Date();

        // Check backwards from today
        for (let i = 0; i < 365; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateStr = this.getDateString(checkDate);

            if (habit.completedDates.includes(dateStr)) {
                streak++;
            } else {
                break;
            }
        }

        return streak;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToLocalStorage() {
        const data = {
            habits: this.habits,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem('habitTrackerData', JSON.stringify(data));
    }

    loadFromLocalStorage() {
        const data = localStorage.getItem('habitTrackerData');
        if (data) {
            try {
                const parsed = JSON.parse(data);
                this.habits = parsed.habits || [];
            } catch (error) {
                console.error('Error loading data:', error);
                this.habits = [];
            }
        }
    }
}

// Initialize the app when DOM is ready
let tracker;
document.addEventListener('DOMContentLoaded', () => {
    tracker = new HabitTracker();
});
