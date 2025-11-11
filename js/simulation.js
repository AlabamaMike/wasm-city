// City simulation and growth mechanics
class CitySimulation {
    constructor(grid) {
        this.grid = grid;
        this.citySatisfaction = 50;
        this.unemploymentRate = 0;
        this.availableJobs = 0;
        this.workforce = 0;
    }

    simulate() {
        this.grid.updateInfrastructure();
        this.updateZoneDevelopment();
        this.calculateCityStats();
        this.updateHappiness();
    }

    updateZoneDevelopment() {
        const residential = this.grid.getAllBuildings(BuildingTypes.RESIDENTIAL);
        const commercial = this.grid.getAllBuildings(BuildingTypes.COMMERCIAL);
        const industrial = this.grid.getAllBuildings(BuildingTypes.INDUSTRIAL);

        // Update residential zones
        residential.forEach(tile => {
            if (this.canGrow(tile)) {
                this.growZone(tile, 'residential');
            }
        });

        // Update commercial zones
        commercial.forEach(tile => {
            if (this.canGrow(tile)) {
                this.growZone(tile, 'commercial');
            }
        });

        // Update industrial zones
        industrial.forEach(tile => {
            if (this.canGrow(tile)) {
                this.growZone(tile, 'industrial');
            }
        });
    }

    canGrow(tile) {
        const building = Buildings[tile.type];
        if (!building) return false;

        // Check if tile has required infrastructure
        if (building.requires.road && !tile.hasRoad) return false;
        if (building.requires.power && !tile.hasPower) return false;
        if (building.requires.water && !tile.hasWater) return false;

        // Check if already at max level
        const levels = BuildingLevels[tile.type];
        if (levels && tile.level >= levels.length - 1) return false;

        // Check if already at max population
        if (tile.population >= building.maxPopulation) return false;

        // Random growth chance (10% per simulation tick if conditions are met)
        return Math.random() < 0.1;
    }

    growZone(tile, zoneType) {
        const levels = BuildingLevels[zoneType];
        if (!levels) return;

        // Increase level if possible
        if (tile.level < levels.length - 1) {
            if (Math.random() < 0.3) { // 30% chance to upgrade level
                tile.level++;
            }
        }

        // Increase population based on level and conditions
        const currentLevel = levels[tile.level];
        const maxPop = zoneType === 'residential'
            ? currentLevel.population
            : (zoneType === 'commercial' ? currentLevel.jobs : currentLevel.jobs);

        if (tile.population < maxPop) {
            // Growth rate affected by happiness
            const growthRate = Math.max(1, Math.floor(maxPop * 0.05 * (this.citySatisfaction / 50)));
            tile.population = Math.min(maxPop, tile.population + growthRate);
        }
    }

    calculateCityStats() {
        const residential = this.grid.getAllBuildings(BuildingTypes.RESIDENTIAL);
        const commercial = this.grid.getAllBuildings(BuildingTypes.COMMERCIAL);
        const industrial = this.grid.getAllBuildings(BuildingTypes.INDUSTRIAL);

        // Calculate workforce (residential population)
        this.workforce = residential.reduce((sum, tile) => sum + tile.population, 0);

        // Calculate available jobs
        this.availableJobs = 0;
        commercial.forEach(tile => {
            const level = BuildingLevels.commercial[tile.level];
            this.availableJobs += level.jobs;
        });
        industrial.forEach(tile => {
            const level = BuildingLevels.industrial[tile.level];
            this.availableJobs += level.jobs;
        });

        // Calculate unemployment
        if (this.workforce > 0) {
            const employed = Math.min(this.workforce, this.availableJobs);
            this.unemploymentRate = Math.max(0, (this.workforce - employed) / this.workforce * 100);
        } else {
            this.unemploymentRate = 0;
        }
    }

    updateHappiness() {
        let happiness = 50; // Base happiness

        // Positive factors
        const parks = this.grid.getAllBuildings(BuildingTypes.PARK).length;
        const police = this.grid.getAllBuildings(BuildingTypes.POLICE).length;
        const fire = this.grid.getAllBuildings(BuildingTypes.FIRE).length;

        happiness += parks * 2;
        happiness += police * 3;
        happiness += fire * 3;

        // Employment factor
        if (this.unemploymentRate < 5) {
            happiness += 10;
        } else if (this.unemploymentRate > 15) {
            happiness -= 15;
        }

        // Pollution factor
        const industrial = this.grid.getAllBuildings(BuildingTypes.INDUSTRIAL);
        const totalPollution = industrial.length * 5;
        const population = this.grid.getTotalPopulation();

        if (population > 0) {
            const pollutionPerCapita = totalPollution / population * 100;
            if (pollutionPerCapita > 50) {
                happiness -= 20;
            } else if (pollutionPerCapita > 20) {
                happiness -= 10;
            }
        }

        // Infrastructure coverage
        const residential = this.grid.getAllBuildings(BuildingTypes.RESIDENTIAL);
        let withInfrastructure = 0;

        residential.forEach(tile => {
            if (tile.hasRoad && tile.hasPower && tile.hasWater) {
                withInfrastructure++;
            }
        });

        if (residential.length > 0) {
            const coverage = withInfrastructure / residential.length;
            if (coverage > 0.9) {
                happiness += 10;
            } else if (coverage < 0.5) {
                happiness -= 10;
            }
        }

        // Clamp happiness between 0 and 100
        this.citySatisfaction = Math.max(0, Math.min(100, happiness));

        // Update individual tile happiness (affects growth)
        residential.forEach(tile => {
            tile.happiness = this.citySatisfaction;
        });
    }

    getStats() {
        return {
            population: this.grid.getTotalPopulation(),
            satisfaction: Math.floor(this.citySatisfaction),
            unemploymentRate: this.unemploymentRate.toFixed(1),
            availableJobs: this.availableJobs,
            workforce: this.workforce
        };
    }
}
