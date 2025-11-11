// Enhanced rendering system with improved graphics
class Renderer {
    constructor(canvas, grid) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.grid = grid;
        this.tileSize = 40; // Increased for more detail
        this.offsetX = 0;
        this.offsetY = 0;

        // Set canvas size
        this.canvas.width = this.grid.width * this.tileSize;
        this.canvas.height = this.grid.height * this.tileSize;

        // Animation frame counter for subtle animations
        this.frame = 0;
    }

    render() {
        this.frame++;
        this.clear();
        this.drawTerrain();
        this.drawBuildings();
        this.drawGrid();
    }

    clear() {
        // Sky blue gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#B0E0E6');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawTerrain() {
        // Draw grass texture for all tiles
        for (let y = 0; y < this.grid.height; y++) {
            for (let x = 0; x < this.grid.width; x++) {
                this.drawGrassTile(x, y);
            }
        }
    }

    drawGrassTile(tileX, tileY) {
        const x = tileX * this.tileSize;
        const y = tileY * this.tileSize;
        const size = this.tileSize;

        // Base grass color with slight variation
        const variation = ((tileX * 7 + tileY * 13) % 10) - 5;
        const baseColor = 100 + variation;

        // Grass gradient
        const gradient = this.ctx.createLinearGradient(x, y, x, y + size);
        gradient.addColorStop(0, `rgb(${baseColor + 20}, ${baseColor + 140}, ${baseColor + 20})`);
        gradient.addColorStop(1, `rgb(${baseColor}, ${baseColor + 120}, ${baseColor})`);

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x, y, size, size);

        // Add subtle grass texture
        this.ctx.fillStyle = `rgba(${baseColor - 20}, ${baseColor + 100}, ${baseColor - 20}, 0.3)`;
        for (let i = 0; i < 8; i++) {
            const px = x + ((tileX * 17 + tileY * 23 + i * 7) % size);
            const py = y + ((tileX * 13 + tileY * 19 + i * 11) % size);
            this.ctx.fillRect(px, py, 2, 2);
        }
    }

    drawGrid() {
        this.ctx.strokeStyle = 'rgba(100, 100, 100, 0.15)';
        this.ctx.lineWidth = 1;

        // Draw subtle grid lines
        for (let x = 0; x <= this.grid.width; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * this.tileSize, 0);
            this.ctx.lineTo(x * this.tileSize, this.canvas.height);
            this.ctx.stroke();
        }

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
        const size = this.tileSize;

        switch (tile.type) {
            case BuildingTypes.ROAD:
                this.drawRoad(tile, x, y, size);
                break;
            case BuildingTypes.POWER:
                this.drawPowerLine(tile, x, y, size);
                break;
            case BuildingTypes.WATER:
                this.drawWaterPipe(tile, x, y, size);
                break;
            case BuildingTypes.RESIDENTIAL:
                this.drawResidential(tile, x, y, size);
                break;
            case BuildingTypes.COMMERCIAL:
                this.drawCommercial(tile, x, y, size);
                break;
            case BuildingTypes.INDUSTRIAL:
                this.drawIndustrial(tile, x, y, size);
                break;
            case BuildingTypes.PARK:
                this.drawPark(tile, x, y, size);
                break;
            case BuildingTypes.POLICE:
                this.drawPoliceStation(tile, x, y, size);
                break;
            case BuildingTypes.FIRE:
                this.drawFireStation(tile, x, y, size);
                break;
        }
    }

    drawRoad(tile, x, y, size) {
        const neighbors = this.grid.getNeighbors(tile.x, tile.y);
        const hasRoadNorth = neighbors.find(n => n.x === tile.x && n.y === tile.y - 1 && n.type === BuildingTypes.ROAD);
        const hasRoadSouth = neighbors.find(n => n.x === tile.x && n.y === tile.y + 1 && n.type === BuildingTypes.ROAD);
        const hasRoadEast = neighbors.find(n => n.x === tile.x + 1 && n.y === tile.y && n.type === BuildingTypes.ROAD);
        const hasRoadWest = neighbors.find(n => n.x === tile.x - 1 && n.y === tile.y && n.type === BuildingTypes.ROAD);

        // Road base with 3D effect
        const roadGradient = this.ctx.createLinearGradient(x, y, x, y + size);
        roadGradient.addColorStop(0, '#404040');
        roadGradient.addColorStop(0.5, '#505050');
        roadGradient.addColorStop(1, '#383838');

        this.ctx.fillStyle = roadGradient;
        this.ctx.fillRect(x + 2, y + 2, size - 4, size - 4);

        // Road markings
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([4, 4]);

        if (hasRoadNorth || hasRoadSouth) {
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y);
            this.ctx.lineTo(x + size / 2, y + size);
            this.ctx.stroke();
        }

        if (hasRoadEast || hasRoadWest) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, y + size / 2);
            this.ctx.lineTo(x + size, y + size / 2);
            this.ctx.stroke();
        }

        this.ctx.setLineDash([]);

        // Curb shadows
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x + 2, y + 2, size - 4, 2);
        this.ctx.fillRect(x + 2, y + 2, 2, size - 4);
    }

    drawPowerLine(tile, x, y, size) {
        const neighbors = this.grid.getNeighbors(tile.x, tile.y);
        const hasPowerNorth = neighbors.find(n => n.x === tile.x && n.y === tile.y - 1 && n.type === BuildingTypes.POWER);
        const hasPowerSouth = neighbors.find(n => n.x === tile.x && n.y === tile.y + 1 && n.type === BuildingTypes.POWER);
        const hasPowerEast = neighbors.find(n => n.x === tile.x + 1 && n.y === tile.y && n.type === BuildingTypes.POWER);
        const hasPowerWest = neighbors.find(n => n.x === tile.x - 1 && n.y === tile.y && n.type === BuildingTypes.POWER);

        // Power pole
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(x + size / 2 - 3, y + size / 2 - 3, 6, 6);

        // Power lines
        this.ctx.strokeStyle = '#FFD700';
        this.ctx.lineWidth = 3;
        this.ctx.shadowColor = 'rgba(255, 215, 0, 0.5)';
        this.ctx.shadowBlur = 5;

        if (hasPowerNorth || !hasPowerSouth) {
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x + size / 2, y);
            this.ctx.stroke();
        }
        if (hasPowerSouth || !hasPowerNorth) {
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x + size / 2, y + size);
            this.ctx.stroke();
        }
        if (hasPowerEast || !hasPowerWest) {
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x + size, y + size / 2);
            this.ctx.stroke();
        }
        if (hasPowerWest || !hasPowerEast) {
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x, y + size / 2);
            this.ctx.stroke();
        }

        this.ctx.shadowBlur = 0;
    }

    drawWaterPipe(tile, x, y, size) {
        const neighbors = this.grid.getNeighbors(tile.x, tile.y);
        const hasWaterNorth = neighbors.find(n => n.x === tile.x && n.y === tile.y - 1 && n.type === BuildingTypes.WATER);
        const hasWaterSouth = neighbors.find(n => n.x === tile.x && n.y === tile.y + 1 && n.type === BuildingTypes.WATER);
        const hasWaterEast = neighbors.find(n => n.x === tile.x + 1 && n.y === tile.y && n.type === BuildingTypes.WATER);
        const hasWaterWest = neighbors.find(n => n.x === tile.x - 1 && n.y === tile.y && n.type === BuildingTypes.WATER);

        // Pipes with gradient
        this.ctx.strokeStyle = '#4169E1';
        this.ctx.lineWidth = 6;
        this.ctx.lineCap = 'round';

        if (hasWaterNorth || !hasWaterSouth) {
            const gradient = this.ctx.createLinearGradient(x + size / 2, y, x + size / 2, y + size / 2);
            gradient.addColorStop(0, '#4169E1');
            gradient.addColorStop(1, '#1E90FF');
            this.ctx.strokeStyle = gradient;
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x + size / 2, y);
            this.ctx.stroke();
        }
        if (hasWaterSouth || !hasWaterNorth) {
            const gradient = this.ctx.createLinearGradient(x + size / 2, y + size / 2, x + size / 2, y + size);
            gradient.addColorStop(0, '#4169E1');
            gradient.addColorStop(1, '#1E90FF');
            this.ctx.strokeStyle = gradient;
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x + size / 2, y + size);
            this.ctx.stroke();
        }
        if (hasWaterEast || !hasWaterWest) {
            const gradient = this.ctx.createLinearGradient(x + size / 2, y + size / 2, x + size, y + size / 2);
            gradient.addColorStop(0, '#4169E1');
            gradient.addColorStop(1, '#1E90FF');
            this.ctx.strokeStyle = gradient;
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x + size, y + size / 2);
            this.ctx.stroke();
        }
        if (hasWaterWest || !hasWaterEast) {
            const gradient = this.ctx.createLinearGradient(x, y + size / 2, x + size / 2, y + size / 2);
            gradient.addColorStop(0, '#1E90FF');
            gradient.addColorStop(1, '#4169E1');
            this.ctx.strokeStyle = gradient;
            this.ctx.beginPath();
            this.ctx.moveTo(x + size / 2, y + size / 2);
            this.ctx.lineTo(x, y + size / 2);
            this.ctx.stroke();
        }

        // Junction
        this.ctx.fillStyle = '#2E5FA3';
        this.ctx.beginPath();
        this.ctx.arc(x + size / 2, y + size / 2, 4, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawResidential(tile, x, y, size) {
        const buildingHeight = 10 + tile.level * 8;
        const buildingWidth = size - 10;

        // Shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x + 7, y + size - buildingHeight + 2, buildingWidth, buildingHeight);

        // Building body with gradient
        const gradient = this.ctx.createLinearGradient(x, y, x + buildingWidth, y);
        gradient.addColorStop(0, '#78B578');
        gradient.addColorStop(0.5, '#90EE90');
        gradient.addColorStop(1, '#6B9B6B');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 5, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Building outline
        this.ctx.strokeStyle = '#4A6B4A';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x + 5, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Windows
        this.drawWindows(tile, x + 5, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Roof
        this.drawRoof(x + 5, y + size - buildingHeight, buildingWidth, '#8B4513');

        // Infrastructure indicators
        this.drawInfrastructureIndicators(tile, x, y, size);

        // Population badge
        if (tile.population > 0) {
            this.drawPopulationBadge(x, y, size, tile.population, tile.happiness);
        }
    }

    drawCommercial(tile, x, y, size) {
        const buildingHeight = 12 + tile.level * 7;
        const buildingWidth = size - 8;

        // Shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x + 6, y + size - buildingHeight + 2, buildingWidth, buildingHeight);

        // Building body with gradient
        const gradient = this.ctx.createLinearGradient(x, y, x + buildingWidth, y);
        gradient.addColorStop(0, '#4169A1');
        gradient.addColorStop(0.5, '#6495ED');
        gradient.addColorStop(1, '#3A5EA1');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 4, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Building outline
        this.ctx.strokeStyle = '#2B4A7C');
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x + 4, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Windows
        this.drawWindows(tile, x + 4, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Awning for shops
        if (tile.level < 2) {
            this.ctx.fillStyle = '#FF6347';
            this.ctx.fillRect(x + 4, y + size - 8, buildingWidth, 3);
        }

        // Infrastructure indicators
        this.drawInfrastructureIndicators(tile, x, y, size);

        // Population badge
        if (tile.population > 0) {
            this.drawJobsBadge(x, y, size, tile.population);
        }
    }

    drawIndustrial(tile, x, y, size) {
        const buildingHeight = 15 + tile.level * 6;
        const buildingWidth = size - 6;

        // Shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x + 5, y + size - buildingHeight + 2, buildingWidth, buildingHeight);

        // Building body with gradient
        const gradient = this.ctx.createLinearGradient(x, y, x + buildingWidth, y);
        gradient.addColorStop(0, '#B8860B');
        gradient.addColorStop(0.5, '#DAA520');
        gradient.addColorStop(1, '#9B7508');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Building outline
        this.ctx.strokeStyle = '#7A5D00';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Industrial windows (smaller)
        this.drawIndustrialWindows(tile, x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Smokestack
        if (tile.population > 20) {
            this.ctx.fillStyle = '#666666';
            this.ctx.fillRect(x + buildingWidth - 8, y + size - buildingHeight - 8, 6, 8);

            // Smoke
            this.ctx.fillStyle = 'rgba(100, 100, 100, 0.4)';
            const smokeOffset = (this.frame * 0.5) % 10;
            this.ctx.beginPath();
            this.ctx.arc(x + buildingWidth - 5, y + size - buildingHeight - 10 - smokeOffset, 4, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Infrastructure indicators
        this.drawInfrastructureIndicators(tile, x, y, size);

        // Population badge
        if (tile.population > 0) {
            this.drawJobsBadge(x, y, size, tile.population);
        }
    }

    drawPark(tile, x, y, size) {
        // Dark green grass base
        const gradient = this.ctx.createRadialGradient(x + size / 2, y + size / 2, 5, x + size / 2, y + size / 2, size / 2);
        gradient.addColorStop(0, '#32CD32');
        gradient.addColorStop(1, '#228B22');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 3, y + 3, size - 6, size - 6);

        // Trees
        for (let i = 0; i < 4; i++) {
            const treeX = x + 10 + (i % 2) * (size - 20);
            const treeY = y + 10 + Math.floor(i / 2) * (size - 20);

            // Tree trunk
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(treeX - 2, treeY, 4, 8);

            // Tree foliage
            this.ctx.fillStyle = '#228B22';
            this.ctx.beginPath();
            this.ctx.arc(treeX, treeY - 2, 6, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Path
        this.ctx.strokeStyle = '#D2B48C';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(x + 5, y + size - 5);
        this.ctx.quadraticCurveTo(x + size / 2, y + size / 2, x + size - 5, y + 5);
        this.ctx.stroke();
    }

    drawPoliceStation(tile, x, y, size) {
        const buildingHeight = 25;
        const buildingWidth = size - 6;

        // Shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x + 5, y + size - buildingHeight + 2, buildingWidth, buildingHeight);

        // Building body
        const gradient = this.ctx.createLinearGradient(x, y, x, y + size);
        gradient.addColorStop(0, '#1E3A5F');
        gradient.addColorStop(1, '#2C5282');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Outline
        this.ctx.strokeStyle = '#14243A';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Police light (flashing)
        const lightOn = Math.floor(this.frame / 20) % 2 === 0;
        this.ctx.fillStyle = lightOn ? '#FF0000' : '#8B0000';
        this.ctx.beginPath();
        this.ctx.arc(x + size / 2, y + size - buildingHeight - 3, 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Windows
        this.drawWindows(tile, x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Badge symbol
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('★', x + size / 2, y + size - buildingHeight / 2);
    }

    drawFireStation(tile, x, y, size) {
        const buildingHeight = 25;
        const buildingWidth = size - 6;

        // Shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.fillRect(x + 5, y + size - buildingHeight + 2, buildingWidth, buildingHeight);

        // Building body
        const gradient = this.ctx.createLinearGradient(x, y, x, y + size);
        gradient.addColorStop(0, '#C41E3A');
        gradient.addColorStop(1, '#DC143C');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Outline
        this.ctx.strokeStyle = '#8B0000';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x + 3, y + size - buildingHeight, buildingWidth, buildingHeight);

        // Garage door
        this.ctx.fillStyle = '#696969';
        this.ctx.fillRect(x + 8, y + size - 12, buildingWidth - 10, 10);

        // Door lines
        this.ctx.strokeStyle = '#505050';
        this.ctx.lineWidth = 1;
        for (let i = 1; i < 4; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x + 8, y + size - 12 + i * 2.5);
            this.ctx.lineTo(x + buildingWidth - 2, y + size - 12 + i * 2.5);
            this.ctx.stroke();
        }

        // Fire symbol
        this.ctx.fillStyle = '#FFA500';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('🔥', x + size / 2, y + size - buildingHeight + 8);
    }

    drawWindows(tile, bx, by, width, height) {
        const windowsPerRow = Math.max(2, Math.floor(width / 10));
        const rows = Math.max(1, Math.floor(height / 8));

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < windowsPerRow; col++) {
                const wx = bx + 6 + col * (width / windowsPerRow);
                const wy = by + 4 + row * (height / rows);

                // Window
                const isLit = tile.hasPower && ((tile.x * 7 + tile.y * 13 + col + row) % 3 !== 0);
                this.ctx.fillStyle = isLit ? '#FFFF99' : '#87CEEB';
                this.ctx.fillRect(wx, wy, 4, 4);

                // Window frame
                this.ctx.strokeStyle = '#333333';
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(wx, wy, 4, 4);
            }
        }
    }

    drawIndustrialWindows(tile, bx, by, width, height) {
        const windowsPerRow = Math.max(3, Math.floor(width / 8));
        const rows = Math.max(2, Math.floor(height / 6));

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < windowsPerRow; col++) {
                const wx = bx + 4 + col * (width / windowsPerRow);
                const wy = by + 3 + row * (height / rows);

                // Small industrial windows
                const isLit = tile.hasPower && ((tile.x + tile.y + col + row) % 2 === 0);
                this.ctx.fillStyle = isLit ? '#FFCC66' : '#5A5A5A';
                this.ctx.fillRect(wx, wy, 3, 3);
            }
        }
    }

    drawRoof(bx, by, width, color) {
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.moveTo(bx, by);
        this.ctx.lineTo(bx + width / 2, by - 5);
        this.ctx.lineTo(bx + width, by);
        this.ctx.closePath();
        this.ctx.fill();

        // Roof outline
        this.ctx.strokeStyle = '#654321';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    drawInfrastructureIndicators(tile, x, y, size) {
        const iconSize = 6;
        let offsetX = x + 2;

        // Power indicator
        if (tile.hasPower) {
            this.ctx.fillStyle = '#FFD700';
            this.ctx.beginPath();
            this.ctx.arc(offsetX + iconSize / 2, y + size - iconSize - 2, iconSize / 2, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.strokeStyle = '#B8860B';
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
            offsetX += iconSize + 2;
        }

        // Water indicator
        if (tile.hasWater) {
            this.ctx.fillStyle = '#4169E1';
            this.ctx.beginPath();
            this.ctx.arc(offsetX + iconSize / 2, y + size - iconSize - 2, iconSize / 2, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.strokeStyle = '#1E3A8A';
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
            offsetX += iconSize + 2;
        }

        // Road indicator
        if (tile.hasRoad) {
            this.ctx.fillStyle = '#404040';
            this.ctx.fillRect(offsetX, y + size - iconSize - 2, iconSize, iconSize);
            this.ctx.strokeStyle = '#202020';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(offsetX, y + size - iconSize - 2, iconSize, iconSize);
        }
    }

    drawPopulationBadge(x, y, size, population, happiness) {
        const badgeWidth = 22;
        const badgeHeight = 12;

        // Badge background
        let bgColor;
        if (happiness >= 75) bgColor = '#22C55E';
        else if (happiness >= 50) bgColor = '#EAB308';
        else if (happiness >= 25) bgColor = '#F97316';
        else bgColor = '#EF4444';

        this.ctx.fillStyle = bgColor;
        this.ctx.fillRect(x + size - badgeWidth - 2, y + 2, badgeWidth, badgeHeight);

        // Badge border
        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x + size - badgeWidth - 2, y + 2, badgeWidth, badgeHeight);

        // Population text
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 9px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(population.toString(), x + size - badgeWidth / 2 - 2, y + 2 + badgeHeight / 2);
    }

    drawJobsBadge(x, y, size, jobs) {
        const badgeWidth = 22;
        const badgeHeight = 12;

        // Badge background
        this.ctx.fillStyle = '#6366F1';
        this.ctx.fillRect(x + size - badgeWidth - 2, y + 2, badgeWidth, badgeHeight);

        // Badge border
        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x + size - badgeWidth - 2, y + 2, badgeWidth, badgeHeight);

        // Jobs text
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.font = 'bold 9px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(jobs.toString(), x + size - badgeWidth / 2 - 2, y + 2 + badgeHeight / 2);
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

        // Highlight with glow effect
        this.ctx.fillStyle = color;
        this.ctx.fillRect(
            x * this.tileSize + 2,
            y * this.tileSize + 2,
            this.tileSize - 4,
            this.tileSize - 4
        );

        // Glow border
        this.ctx.strokeStyle = color.replace('0.5', '0.8');
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(
            x * this.tileSize + 2,
            y * this.tileSize + 2,
            this.tileSize - 4,
            this.tileSize - 4
        );
    }
}
