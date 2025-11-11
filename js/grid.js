// Grid management system
class CityGrid {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.tiles = [];
        this.initialize();
    }

    initialize() {
        // Create empty grid
        for (let y = 0; y < this.height; y++) {
            this.tiles[y] = [];
            for (let x = 0; x < this.width; x++) {
                this.tiles[y][x] = {
                    type: BuildingTypes.EMPTY,
                    level: 0,
                    population: 0,
                    hasRoad: false,
                    hasPower: false,
                    hasWater: false,
                    happiness: 50,
                    pollution: 0,
                    x: x,
                    y: y
                };
            }
        }
    }

    getTile(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
            return null;
        }
        return this.tiles[y][x];
    }

    setTile(x, y, type) {
        const tile = this.getTile(x, y);
        if (!tile) return false;

        tile.type = type;
        tile.level = 0;
        tile.population = 0;

        return true;
    }

    canBuild(x, y, type) {
        const tile = this.getTile(x, y);
        if (!tile) return false;

        // Can't build on existing buildings (except empty land)
        if (tile.type !== BuildingTypes.EMPTY) {
            return false;
        }

        return true;
    }

    buildTile(x, y, type) {
        if (!this.canBuild(x, y, type)) {
            return false;
        }

        return this.setTile(x, y, type);
    }

    demolishTile(x, y) {
        return this.setTile(x, y, BuildingTypes.EMPTY);
    }

    getNeighbors(x, y) {
        const neighbors = [];
        const directions = [
            { dx: -1, dy: 0 },  // left
            { dx: 1, dy: 0 },   // right
            { dx: 0, dy: -1 },  // up
            { dx: 0, dy: 1 }    // down
        ];

        for (const dir of directions) {
            const tile = this.getTile(x + dir.dx, y + dir.dy);
            if (tile) {
                neighbors.push(tile);
            }
        }

        return neighbors;
    }

    getNeighborsExtended(x, y, radius = 2) {
        const neighbors = [];

        for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                if (dx === 0 && dy === 0) continue;

                const tile = this.getTile(x + dx, y + dy);
                if (tile) {
                    neighbors.push(tile);
                }
            }
        }

        return neighbors;
    }

    hasRoadAccess(x, y) {
        const tile = this.getTile(x, y);
        if (!tile) return false;

        if (tile.type === BuildingTypes.ROAD) return true;

        const neighbors = this.getNeighbors(x, y);
        return neighbors.some(n => n.type === BuildingTypes.ROAD || n.hasRoad);
    }

    updateInfrastructure() {
        // Reset infrastructure flags
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.tiles[y][x];
                tile.hasRoad = false;
                tile.hasPower = false;
                tile.hasWater = false;
            }
        }

        // Propagate infrastructure
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.tiles[y][x];

                // Roads
                if (tile.type === BuildingTypes.ROAD) {
                    tile.hasRoad = true;
                    this.propagateToNeighbors(x, y, 'hasRoad');
                }

                // Power
                if (tile.type === BuildingTypes.POWER) {
                    tile.hasPower = true;
                    this.propagateToNeighbors(x, y, 'hasPower');
                }

                // Water
                if (tile.type === BuildingTypes.WATER) {
                    tile.hasWater = true;
                    this.propagateToNeighbors(x, y, 'hasWater');
                }
            }
        }
    }

    propagateToNeighbors(x, y, property) {
        const neighbors = this.getNeighbors(x, y);
        for (const neighbor of neighbors) {
            if (!neighbor[property]) {
                neighbor[property] = true;
            }
        }
    }

    getTotalPopulation() {
        let total = 0;
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                total += this.tiles[y][x].population;
            }
        }
        return total;
    }

    getAllBuildings(type = null) {
        const buildings = [];
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.tiles[y][x];
                if (type === null || tile.type === type) {
                    if (tile.type !== BuildingTypes.EMPTY) {
                        buildings.push(tile);
                    }
                }
            }
        }
        return buildings;
    }
}
