# WebCity - A SimCity-Inspired Web Game

A web-based city building game inspired by the classic SimCity experience. Build and manage your own thriving metropolis with zones, infrastructure, and population management.

## Features

### Core Gameplay
- **Grid-Based City Building** - 30x20 tile grid for your city
- **Zoning System** - Residential, Commercial, and Industrial zones
- **Infrastructure** - Roads, power lines, and water pipes
- **Dynamic Population** - Citizens move in and grow your city
- **Economy System** - Manage budget, taxes, and expenses
- **City Services** - Parks, police stations, and fire departments
- **Real-Time Simulation** - Watch your city grow and evolve

### Zoning Types

#### Residential Zones 🏠
- **Cost:** $100
- **Monthly Upkeep:** $5
- **Max Population:** 100 per zone
- **Requirements:** Road, Power, Water
- **Tax Revenue:** $50/month (when developed)
- **4 Development Levels:** House → Townhouse → Apartment → High-rise

#### Commercial Zones 🏪
- **Cost:** $150
- **Monthly Upkeep:** $8
- **Provides:** 15-50 jobs (based on level)
- **Requirements:** Road, Power, Water
- **Tax Revenue:** $100/month (when developed)
- **4 Development Levels:** Small Shop → Store → Shopping Center → Mall

#### Industrial Zones 🏭
- **Cost:** $200
- **Monthly Upkeep:** $10
- **Provides:** 25-75 jobs (based on level)
- **Requirements:** Road, Power (x2), Water
- **Tax Revenue:** $150/month (when developed)
- **Pollution:** Generates 5 pollution per zone
- **4 Development Levels:** Small Factory → Factory → Industrial Complex → Manufacturing Plant

### Infrastructure

#### Roads 🛣️
- **Cost:** $10
- **Monthly Upkeep:** $1
- **Purpose:** Connects zones and allows development

#### Power Lines ⚡
- **Cost:** $20
- **Monthly Upkeep:** $2
- **Purpose:** Provides electricity to adjacent tiles

#### Water Pipes 💧
- **Cost:** $15
- **Monthly Upkeep:** $1
- **Purpose:** Provides water to adjacent tiles

### City Services

#### Parks 🌳
- **Cost:** $50
- **Monthly Upkeep:** $3
- **Benefit:** Increases city happiness by 5%

#### Police Station 👮
- **Cost:** $500
- **Monthly Upkeep:** $50
- **Benefit:** Increases safety by 10%

#### Fire Station 🚒
- **Cost:** $500
- **Monthly Upkeep:** $50
- **Benefit:** Increases safety by 10%

## How to Play

### Getting Started

1. Open `index.html` in a modern web browser
2. You start with **$50,000** budget
3. Build roads first to create your city infrastructure
4. Zone residential areas for population
5. Add commercial and industrial zones for jobs
6. Connect everything with power and water
7. Watch your city grow!

### Building Strategy

1. **Start Small** - Build a few residential zones with road access
2. **Add Infrastructure** - Connect power and water lines
3. **Create Jobs** - Build commercial/industrial zones
4. **Balance Budget** - Watch monthly income vs expenses
5. **Expand Gradually** - Add more zones as population grows
6. **Add Services** - Build parks, police, and fire stations to boost happiness

### Game Controls

- **Click** on toolbar buttons to select building type
- **Click** on map to place buildings
- **Info Tool** - Click tiles to see detailed information
- **Bulldoze Tool** - Remove buildings (costs $5)
- **Pause Button** - Pause/resume the game
- **Speed Button** - Cycle through game speeds (1x, 2x, 3x)

### Understanding the Display

#### Tile Indicators
- **Top-left yellow dot** - Has power
- **Top-right blue dot** - Has water
- **Bottom-left gray dot** - Has road access
- **Number in corner** - Current population/workers
- **Colored border (residential)** - Happiness level
  - Green: Very Happy (75%+)
  - Yellow: Happy (50-75%)
  - Orange: Unhappy (25-50%)
  - Red: Very Unhappy (0-25%)

#### Development Levels
Buildings automatically upgrade through 4 levels as they grow:
- Level 1: Basic building
- Level 2: Improved building
- Level 3: Advanced building
- Level 4: Maximum development

### Economy Tips

- **Tax Revenue** comes from developed zones
- **Upkeep Costs** increase with each building
- **Balance is key** - Too many zones without infrastructure = no growth
- **Monthly Budget** is processed every game month
- **Bankruptcy** occurs if budget drops below $0

### Growth Mechanics

Zones grow when:
- ✓ Connected to road
- ✓ Has required infrastructure (power, water)
- ✓ City happiness is adequate
- ✓ Jobs available (for residential)
- ✓ Workers available (for commercial/industrial)

Zones won't grow if:
- ✗ Missing infrastructure
- ✗ No road access
- ✗ City happiness too low
- ✗ High unemployment
- ✗ Too much pollution

## Technical Details

### Architecture

The game is built with vanilla JavaScript using a modular architecture:

- **buildings.js** - Building type definitions and properties
- **grid.js** - City grid management and tile operations
- **economy.js** - Budget, taxes, and financial calculations
- **simulation.js** - Population growth and city statistics
- **renderer.js** - Canvas rendering and visual display
- **ui.js** - User interface and interaction handling
- **game.js** - Main game loop and coordination

### Browser Compatibility

- Modern browsers with HTML5 Canvas support
- Chrome, Firefox, Safari, Edge (latest versions)
- No external dependencies or libraries required

### Performance

- 30x20 grid (600 tiles)
- 60 FPS rendering
- Adjustable game speed (1x, 2x, 3x)
- Optimized for smooth gameplay

## Debug Tools

Open browser console and use:

```javascript
// View current game state
debugGame()

// Add money (testing/cheat)
addMoney(10000)
```

## Future Enhancements

Possible additions:
- Save/Load game state
- Disasters (fires, earthquakes)
- More building types
- Larger maps
- Advanced statistics and charts
- Sound effects and music
- Terrain types
- Transportation systems
- Education and healthcare systems

## Credits

Inspired by the classic SimCity series by Maxis/EA.

Built with ❤️ using vanilla JavaScript and HTML5 Canvas.

## License

MIT License - Feel free to modify and expand!