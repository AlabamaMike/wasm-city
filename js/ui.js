// UI and user interaction handling
class UIController {
    constructor(game) {
        this.game = game;
        this.selectedTool = null;
        this.isPaused = false;
        this.gameSpeed = 1;

        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Tool buttons
        const toolButtons = document.querySelectorAll('.tool-btn');
        toolButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tool = btn.dataset.tool;
                this.selectTool(tool, btn.dataset.cost);

                // Update active state
                toolButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Canvas click
        const canvas = document.getElementById('game-canvas');
        canvas.addEventListener('click', (e) => {
            this.handleCanvasClick(e);
        });

        // Canvas hover for preview
        canvas.addEventListener('mousemove', (e) => {
            this.handleCanvasHover(e);
        });

        // Pause button
        const pauseBtn = document.getElementById('pause-btn');
        pauseBtn.addEventListener('click', () => {
            this.togglePause();
        });

        // Speed button
        const speedBtn = document.getElementById('speed-btn');
        speedBtn.addEventListener('click', () => {
            this.cycleSpeed();
        });
    }

    selectTool(tool, cost) {
        this.selectedTool = {
            type: tool,
            cost: parseInt(cost) || 0
        };

        this.showMessage(`Selected: ${Buildings[tool]?.name || tool}. Cost: $${this.selectedTool.cost}`);
    }

    handleCanvasClick(e) {
        if (!this.selectedTool) {
            this.showMessage('Please select a tool from the menu');
            return;
        }

        const pos = this.game.renderer.getTileFromMousePos(e.clientX, e.clientY);

        if (this.selectedTool.type === 'info') {
            this.showTileInfo(pos.x, pos.y);
            return;
        }

        if (this.selectedTool.type === 'bulldoze') {
            this.demolishTile(pos.x, pos.y);
            return;
        }

        this.buildTile(pos.x, pos.y);
    }

    handleCanvasHover(e) {
        if (!this.selectedTool) return;

        const pos = this.game.renderer.getTileFromMousePos(e.clientX, e.clientY);

        // Redraw with highlight
        this.game.renderer.render();

        // Show preview
        const canBuild = this.game.grid.canBuild(pos.x, pos.y, this.selectedTool.type);
        const color = canBuild ? 'rgba(0, 255, 0, 0.3)' : 'rgba(255, 0, 0, 0.3)';

        if (this.selectedTool.type !== 'info') {
            this.game.renderer.highlightTile(pos.x, pos.y, color);
        } else {
            this.game.renderer.highlightTile(pos.x, pos.y, 'rgba(255, 255, 0, 0.3)');
        }
    }

    buildTile(x, y) {
        const tool = this.selectedTool.type;
        const cost = this.selectedTool.cost;

        // Check if can afford
        if (!this.game.economy.canAfford(cost)) {
            this.showMessage('Insufficient funds!');
            return;
        }

        // Check if can build
        if (!this.game.grid.canBuild(x, y, tool)) {
            this.showMessage('Cannot build here!');
            return;
        }

        // Build and pay
        if (this.game.grid.buildTile(x, y, tool)) {
            this.game.economy.spend(cost);
            this.showMessage(`Built ${Buildings[tool].name} for $${cost}`);
            this.updateStats();
        }
    }

    demolishTile(x, y) {
        const tile = this.game.grid.getTile(x, y);
        if (!tile || tile.type === BuildingTypes.EMPTY) {
            this.showMessage('Nothing to demolish here');
            return;
        }

        const cost = this.selectedTool.cost;
        if (!this.game.economy.canAfford(cost)) {
            this.showMessage('Insufficient funds!');
            return;
        }

        this.game.grid.demolishTile(x, y);
        this.game.economy.spend(cost);
        this.showMessage(`Demolished building for $${cost}`);
        this.updateStats();
    }

    showTileInfo(x, y) {
        const tile = this.game.grid.getTile(x, y);
        if (!tile) return;

        const building = Buildings[tile.type];
        const infoPanel = document.getElementById('info-panel');
        const tileInfo = document.getElementById('tile-info');

        let info = `<strong>Type:</strong> ${building.name}<br>`;
        info += `<strong>Position:</strong> (${x}, ${y})<br>`;

        if (tile.population > 0) {
            info += `<strong>Population:</strong> ${tile.population}<br>`;
        }

        if (tile.level > 0) {
            info += `<strong>Level:</strong> ${tile.level + 1}<br>`;
        }

        info += `<br><strong>Infrastructure:</strong><br>`;
        info += `Road: ${tile.hasRoad ? '✓' : '✗'}<br>`;
        info += `Power: ${tile.hasPower ? '✓' : '✗'}<br>`;
        info += `Water: ${tile.hasWater ? '✓' : '✗'}<br>`;

        if (tile.type === BuildingTypes.RESIDENTIAL) {
            info += `<br><strong>Happiness:</strong> ${Math.floor(tile.happiness)}%<br>`;
        }

        tileInfo.innerHTML = info;
        infoPanel.classList.remove('hidden');

        // Hide after 5 seconds
        setTimeout(() => {
            infoPanel.classList.add('hidden');
        }, 5000);
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        const btn = document.getElementById('pause-btn');
        btn.textContent = this.isPaused ? '▶️ Resume' : '⏸️ Pause';

        if (this.isPaused) {
            this.game.stop();
            this.showMessage('Game paused');
        } else {
            this.game.start();
            this.showMessage('Game resumed');
        }
    }

    cycleSpeed() {
        const speeds = [1, 2, 3];
        const currentIndex = speeds.indexOf(this.gameSpeed);
        this.gameSpeed = speeds[(currentIndex + 1) % speeds.length];

        const btn = document.getElementById('speed-btn');
        const labels = ['▶️ Normal', '⏩ Fast', '⏭️ Very Fast'];
        btn.textContent = labels[speeds.indexOf(this.gameSpeed)];

        this.game.setSpeed(this.gameSpeed);
        this.showMessage(`Game speed: ${this.gameSpeed}x`);
    }

    updateStats() {
        const stats = this.game.simulation.getStats();
        const economy = this.game.economy.getStatus();

        document.getElementById('budget').textContent = this.game.economy.formatMoney(economy.budget);
        document.getElementById('population').textContent = stats.population.toLocaleString();
        document.getElementById('satisfaction').textContent = stats.satisfaction + '%';
    }

    updateDate(year, month) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        document.getElementById('date').textContent = `${months[month]} ${year}`;
    }

    showMessage(message) {
        const messageBar = document.getElementById('message-bar');
        messageBar.textContent = message;
    }

    showBudgetUpdate(income, expenses, net) {
        let message = `Monthly Budget: Income $${income.toLocaleString()}, Expenses $${expenses.toLocaleString()}, Net: `;
        if (net >= 0) {
            message += `+$${net.toLocaleString()}`;
        } else {
            message += `-$${Math.abs(net).toLocaleString()}`;
        }
        this.showMessage(message);
    }
}
