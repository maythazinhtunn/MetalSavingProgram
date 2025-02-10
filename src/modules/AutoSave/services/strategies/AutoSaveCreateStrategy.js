const { AutosaveConfigurationsPlanMode, AutosaveConfigurationsGoalMode} = require('../../../../models');

class AutoSaveCreateStrategy{
    execute(data) {
        if(data.Source_Wallet != null){
        }

        const goalUnits = new Set(["XAU", "XAG", "XPT"]);
        const planUnits = new Set(["USD", "SGD"]);
        
        if (data.mode === "goal" || goalUnits.has(data.Source_Unit)){ 
            this.createGoalMode(data);
        } else if (data.mode === "plan" || planUnits.has(data.Source_Unit)) {
            this.createPlanMode(data);
       console.log();     
        } else {
            throw new Error("Invalid mode");
        }
        
    }

    async createPlanMode(data){
        await AutosaveConfigurationsPlanMode.create(data);
        return true;
    }


    async createGoalMode(data){
        await AutosaveConfigurationsGoalMode.create(data);
    }
    
}


module.exports = AutoSaveCreateStrategy;