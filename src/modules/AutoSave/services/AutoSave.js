const AutoSaveType = require('./AutoSaveType')


class AutoSaveProcessor {

    constructor(strategy){
        this.strategy = strategy
    }

    /**
     * Sets the strategy for the AutoSaveProcessor.
     *
     * @param {AutoSaveStrategy} strategy - The strategy to be used for processing AutoSave operations.
     * @returns {void}
     */
    setStrategy(strategy) {
        this.strategy = strategy;
    }

    /**
     * Processes the AutoSave strategy based on the set strategy.
     * If no strategy is set, it logs a message and returns 'No strategy set'.
     *
     * @returns {string|void} - If a strategy is set, it returns nothing.
     * If no strategy is set, it returns 'No strategy set'.
     */
    process(data = {}) {
        if(this.strategy) {
            console.log("process", this.strategy)
            this.strategy.execute(data);
        }else {
            console.log('No strategy set');
            return 'No strategy set';
        }
    }

    /**
     * Creates and returns an instance of a strategy based on the given type.
     *
     * @param {string} type - The type of strategy to create.
     * @returns {AutoSaveStrategy} - An instance of the corresponding strategy.
     * @throws {Error} - If the given type is invalid.
     */
    static createStrategy(type) {
        const AutoSaveCreateStrategy = require("./strategies/AutoSaveCreateStrategy");
        const DepositStrategy = require("./strategies/DepositStrategy");
        const SaveMetalStrategy = require("./strategies/SaveMetalStrategy");
        const StorageFeeStrategy = require("./strategies/StorageFeeStrategy");
        const StorageFeeExecuteStrategy = require("./strategies/StorageFeeExecuteStrategy");


        switch (type) {
            case AutoSaveType.CREATE:
                return new AutoSaveCreateStrategy();
            case AutoSaveType.DEPOSIT:
                return new DepositStrategy();
            case AutoSaveType.SAVEMETAL:
                return new SaveMetalStrategy();
            case AutoSaveType.STORAGE_COLLECT:
                console.log("Create Strategry")
                return new StorageFeeStrategy();
            case AutoSaveType.STORAGE_EXECUTE:
                console.log("Create Strategry")
                return new StorageFeeExecuteStrategy();
            default:
                throw new Error("Invalid");
        }
    }
}

module.exports = AutoSaveProcessor;