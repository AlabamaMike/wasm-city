// Main game engine
class Game {
    constructor() {
        this.gridWidth = 30;
        this.gridHeight = 20;

        // Initialize game systems
        this.grid = new CityGrid(this.gridWidth, this.gridHeight);
        this.economy = new Economy();
        this.simulation = new CitySimulation(this.grid);

        // Initialize renderer
        const canvas = document.getElementById('game-canvas');
        this.renderer = new Renderer(canvas, this.grid);

        // Initialize UI controller
        this.ui = new UIController(this);

        // Game time
        this.year = 1900;
        this.month = 0;
        this.tickCounter = 0;
        this.ticksPerMonth = 30; // 30 ticks = 1 month
        this.speed = 1;

        // Game loop
        this.isRunning = false;
        this.lastUpdateTime = 0;
        this.updateInterval = 1000; // Base update every 1 second

        // Initial render
        this.renderer.render();
        this.ui.updateStats();
        this.ui.updateDate(this.year, this.month);
    }

    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.lastUpdateTime = Date.now();
        this.gameLoop();
    }

    stop() {
        this.isRunning = false;
    }

    setSpeed(speed) {
        this.speed = speed;
    }

    gameLoop() {
        if (!this.isRunning) return;

        const currentTime = Date.now();
        const deltaTime = currentTime - this.lastUpdateTime;

        // Update at intervals based on speed
        const adjustedInterval = this.updateInterval / this.speed;

        if (deltaTime >= adjustedInterval) {
            this.update();
            this.lastUpdateTime = currentTime;
        }

        // Render every frame
        this.render();

        // Continue loop
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        this.tickCounter++;

        // Update simulation every tick
        this.simulation.simulate();

        // Process monthly budget
        if (this.tickCounter >= this.ticksPerMonth) {
            this.tickCounter = 0;
            this.advanceMonth();
        }

        // Update UI
        this.ui.updateStats();
    }

    advanceMonth() {
        this.month++;
        if (this.month >= 12) {
            this.month = 0;
            this.year++;
        }

        // Process monthly budget
        const budget = this.economy.processMonthlyBudget(this.grid);
        this.ui.showBudgetUpdate(budget.income, budget.expenses, budget.net);

        // Update date display
        this.ui.updateDate(this.year, this.month);

        // Check for bankruptcy
        if (this.economy.budget < 0) {
            this.handleBankruptcy();
        }
    }

    handleBankruptcy() {
        this.stop();
        this.ui.showMessage('⚠️ BANKRUPTCY! Your city has run out of money. Game Over.');

        // Optional: You could show a game over screen or restart option
        setTimeout(() => {
            if (confirm('Your city went bankrupt! Start a new city?')) {
                window.location.reload();
            }
        }, 2000);
    }

    render() {
        this.renderer.render();
    }
}

// Initialize and start game when page loads
let game;

window.addEventListener('load', () => {
    game = new Game();

    // Show welcome message
    setTimeout(() => {
        game.ui.showMessage('Welcome to WebCity! Build roads to connect zones. Zones need power and water to grow.');
    }, 1000);

    // Auto-start after a brief delay
    setTimeout(() => {
        game.start();
    }, 2000);
});

// Debug helper (accessible from console)
window.debugGame = () => {
    console.log('Game State:', {
        budget: game.economy.budget,
        population: game.grid.getTotalPopulation(),
        year: game.year,
        month: game.month,
        satisfaction: game.simulation.citySatisfaction,
        buildings: {
            residential: game.grid.getAllBuildings(BuildingTypes.RESIDENTIAL).length,
            commercial: game.grid.getAllBuildings(BuildingTypes.COMMERCIAL).length,
            industrial: game.grid.getAllBuildings(BuildingTypes.INDUSTRIAL).length
        }
    });
};

// Cheat codes for testing
window.addMoney = (amount = 10000) => {
    game.economy.earn(amount);
    game.ui.updateStats();
    game.ui.showMessage(`Added $${amount.toLocaleString()} to budget (cheat)`);
};
