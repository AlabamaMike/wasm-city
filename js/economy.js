// Economy and budget management
class Economy {
    constructor() {
        this.budget = 50000;
        this.taxRate = 0.07; // 7% tax rate
        this.monthlyIncome = 0;
        this.monthlyExpenses = 0;
        this.history = [];
    }

    canAfford(cost) {
        return this.budget >= cost;
    }

    spend(amount) {
        if (!this.canAfford(amount)) {
            return false;
        }
        this.budget -= amount;
        return true;
    }

    earn(amount) {
        this.budget += amount;
    }

    calculateMonthlyIncome(grid) {
        let income = 0;

        // Tax revenue from zones
        const residential = grid.getAllBuildings(BuildingTypes.RESIDENTIAL);
        const commercial = grid.getAllBuildings(BuildingTypes.COMMERCIAL);
        const industrial = grid.getAllBuildings(BuildingTypes.INDUSTRIAL);

        residential.forEach(tile => {
            income += Buildings.residential.taxRevenue * (tile.population / 100);
        });

        commercial.forEach(tile => {
            income += Buildings.commercial.taxRevenue * (tile.population / 50);
        });

        industrial.forEach(tile => {
            income += Buildings.industrial.taxRevenue * (tile.population / 30);
        });

        this.monthlyIncome = Math.floor(income);
        return this.monthlyIncome;
    }

    calculateMonthlyExpenses(grid) {
        let expenses = 0;

        // Upkeep costs for all buildings
        const allBuildings = grid.getAllBuildings();

        allBuildings.forEach(tile => {
            const building = Buildings[tile.type];
            if (building && building.upkeep) {
                expenses += building.upkeep;
            }
        });

        this.monthlyExpenses = Math.floor(expenses);
        return this.monthlyExpenses;
    }

    processMonthlyBudget(grid) {
        const income = this.calculateMonthlyIncome(grid);
        const expenses = this.calculateMonthlyExpenses(grid);
        const netChange = income - expenses;

        this.budget += netChange;

        // Keep history
        this.history.push({
            income: income,
            expenses: expenses,
            net: netChange,
            balance: this.budget
        });

        // Keep only last 12 months
        if (this.history.length > 12) {
            this.history.shift();
        }

        return {
            income: income,
            expenses: expenses,
            net: netChange,
            balance: this.budget
        };
    }

    getStatus() {
        return {
            budget: this.budget,
            income: this.monthlyIncome,
            expenses: this.monthlyExpenses,
            net: this.monthlyIncome - this.monthlyExpenses
        };
    }

    formatMoney(amount) {
        return '$' + amount.toLocaleString();
    }
}
