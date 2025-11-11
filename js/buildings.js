// Building type definitions
const BuildingTypes = {
    EMPTY: 'empty',
    ROAD: 'road',
    POWER: 'power',
    WATER: 'water',
    RESIDENTIAL: 'residential',
    COMMERCIAL: 'commercial',
    INDUSTRIAL: 'industrial',
    PARK: 'park',
    POLICE: 'police',
    FIRE: 'fire'
};

// Building properties and costs
const Buildings = {
    empty: {
        name: 'Empty Land',
        cost: 0,
        upkeep: 0,
        color: '#90EE90',
        symbol: '',
        provides: {},
        requires: {}
    },
    road: {
        name: 'Road',
        cost: 10,
        upkeep: 1,
        color: '#404040',
        symbol: '═',
        provides: { transport: 1 },
        requires: {}
    },
    power: {
        name: 'Power Line',
        cost: 20,
        upkeep: 2,
        color: '#FFD700',
        symbol: '⚡',
        provides: { power: 10 },
        requires: {}
    },
    water: {
        name: 'Water Pipe',
        cost: 15,
        upkeep: 1,
        color: '#4169E1',
        symbol: '~',
        provides: { water: 10 },
        requires: {}
    },
    residential: {
        name: 'Residential Zone',
        cost: 100,
        upkeep: 5,
        color: '#90EE90',
        symbol: '🏠',
        provides: { housing: 10 },
        requires: { road: 1, power: 1, water: 1 },
        taxRevenue: 50,
        population: 0,
        maxPopulation: 100
    },
    commercial: {
        name: 'Commercial Zone',
        cost: 150,
        upkeep: 8,
        color: '#4169E1',
        symbol: '🏪',
        provides: { jobs: 15, commerce: 1 },
        requires: { road: 1, power: 1, water: 1 },
        taxRevenue: 100,
        population: 0,
        maxPopulation: 50
    },
    industrial: {
        name: 'Industrial Zone',
        cost: 200,
        upkeep: 10,
        color: '#FFD700',
        symbol: '🏭',
        provides: { jobs: 25, goods: 1 },
        requires: { road: 1, power: 2, water: 1 },
        taxRevenue: 150,
        population: 0,
        maxPopulation: 30,
        pollution: 5
    },
    park: {
        name: 'Park',
        cost: 50,
        upkeep: 3,
        color: '#228B22',
        symbol: '🌳',
        provides: { happiness: 5 },
        requires: {}
    },
    police: {
        name: 'Police Station',
        cost: 500,
        upkeep: 50,
        color: '#000080',
        symbol: '👮',
        provides: { safety: 10 },
        requires: { road: 1, power: 1 }
    },
    fire: {
        name: 'Fire Station',
        cost: 500,
        upkeep: 50,
        color: '#DC143C',
        symbol: '🚒',
        provides: { safety: 10 },
        requires: { road: 1, power: 1 }
    }
};

// Building level/development stages
const BuildingLevels = {
    residential: [
        { level: 0, symbol: '🏠', population: 10, name: 'Small House' },
        { level: 1, symbol: '🏘️', population: 30, name: 'Townhouse' },
        { level: 2, symbol: '🏢', population: 60, name: 'Apartment' },
        { level: 3, symbol: '🏙️', population: 100, name: 'High-rise' }
    ],
    commercial: [
        { level: 0, symbol: '🏪', jobs: 5, name: 'Small Shop' },
        { level: 1, symbol: '🏬', jobs: 15, name: 'Store' },
        { level: 2, symbol: '🏢', jobs: 30, name: 'Shopping Center' },
        { level: 3, symbol: '🏙️', jobs: 50, name: 'Mall' }
    ],
    industrial: [
        { level: 0, symbol: '🏭', jobs: 10, name: 'Small Factory' },
        { level: 1, symbol: '🏭', jobs: 25, name: 'Factory' },
        { level: 2, symbol: '🏭', jobs: 50, name: 'Industrial Complex' },
        { level: 3, symbol: '🏭', jobs: 75, name: 'Manufacturing Plant' }
    ]
};
