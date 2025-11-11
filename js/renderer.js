// Rendering system for the game
class Renderer {
    constructor(canvas, grid) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.grid = grid;
        this.tileSize = 32;
        this.offsetX = 0;
        this.offsetY = 0;

        // Set canvas size
        this.canvas.width = this.grid.width * this.tileSize;
        this.canvas.height = this.grid.height * this.tileSize;
    }

    render() {
        this.clear();
        this.drawGrid();
        this.drawBuildings();
    }

    clear() {
        // Sky blue background
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawGrid() {
        this.ctx.strokeStyle = '#cccccc';
        this.ctx.lineWidth = 1;

        // Draw vertical lines
        for (let x = 0; x <= this.grid.width; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * this.tileSize, 0);
            this.ctx.lineTo(x * this.tileSize, this.canvas.height);
            this.ctx.stroke();
        }

        // Draw horizontal lines
        for (let y = 0; y <= this.grid.height; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * this.tileSize);
            this.ctx.lineTo(this.canvas.width, y * this.tileSize);
            this.ctx.stroke();
        }
    }

    drawBuildings() {
        for (let y = 0; y < this.grid.height; y++) {
            for (let x = 0; x < this.grid.width; x++) {
                const tile = this.grid.getTile(x, y);
                this.drawTile(tile);
            }
        }
    }

    drawTile(tile) {
        const x = tile.x * this.tileSize;
        const y = tile.y * this.tileSize;

        const building = Buildings[tile.type];
        if (!building) return;

        // Draw base tile
        this.ctx.fillStyle = building.color;
        this.ctx.fillRect(x + 1, y + 1, this.tileSize - 2, this.tileSize - 2);

        // Draw infrastructure indicators (small corners)
        if (tile.type !== BuildingTypes.EMPTY) {
            // Power indicator (top-left)
            if (tile.hasPower) {
                this.ctx.fillStyle = '#FFD700';
                this.ctx.fillRect(x + 2, y + 2, 4, 4);
            }

            // Water indicator (top-right)
            if (tile.hasWater) {
                this.ctx.fillStyle = '#4169E1';
                this.ctx.fillRect(x + this.tileSize - 6, y + 2, 4, 4);
            }

            // Road indicator (bottom-left)
            if (tile.hasRoad) {
                this.ctx.fillStyle = '#404040';
                this.ctx.fillRect(x + 2, y + this.tileSize - 6, 4, 4);
            }
        }

        // Draw building symbol
        if (building.symbol) {
            this.ctx.font = '20px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';

            // Get appropriate symbol based on level
            let symbol = building.symbol;
            if (BuildingLevels[tile.type]) {
                const levelData = BuildingLevels[tile.type][tile.level];
                symbol = levelData.symbol;
            }

            // Draw symbol with shadow for better visibility
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fillText(symbol, x + this.tileSize / 2 + 1, y + this.tileSize / 2 + 1);

            this.ctx.fillStyle = '#ffffff';
            this.ctx.fillText(symbol, x + this.tileSize / 2, y + this.tileSize / 2);
        }

        // Draw population indicator for zones with people
        if (tile.population > 0) {
            this.ctx.font = 'bold 10px Arial';
            this.ctx.textAlign = 'right';
            this.ctx.textBaseline = 'bottom';

            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(x + this.tileSize - 20, y + this.tileSize - 12, 18, 10);

            this.ctx.fillStyle = '#ffffff';
            this.ctx.fillText(tile.population.toString(), x + this.tileSize - 3, y + this.tileSize - 3);
        }

        // Draw happiness indicator (colored border for residential)
        if (tile.type === BuildingTypes.RESIDENTIAL && tile.population > 0) {
            let happinessColor;
            if (tile.happiness >= 75) {
                happinessColor = '#00ff00'; // Green
            } else if (tile.happiness >= 50) {
                happinessColor = '#ffff00'; // Yellow
            } else if (tile.happiness >= 25) {
                happinessColor = '#ff9900'; // Orange
            } else {
                happinessColor = '#ff0000'; // Red
            }

            this.ctx.strokeStyle = happinessColor;
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(x + 1, y + 1, this.tileSize - 2, this.tileSize - 2);
        }
    }

    getTileFromMousePos(mouseX, mouseY) {
        const rect = this.canvas.getBoundingClientRect();
        const x = mouseX - rect.left;
        const y = mouseY - rect.top;

        const tileX = Math.floor(x / this.tileSize);
        const tileY = Math.floor(y / this.tileSize);

        return { x: tileX, y: tileY };
    }

    highlightTile(x, y, color = 'rgba(255, 255, 0, 0.5)') {
        if (x < 0 || x >= this.grid.width || y < 0 || y >= this.grid.height) {
            return;
        }

        this.ctx.fillStyle = color;
        this.ctx.fillRect(
            x * this.tileSize + 1,
            y * this.tileSize + 1,
            this.tileSize - 2,
            this.tileSize - 2
        );
    }
}
