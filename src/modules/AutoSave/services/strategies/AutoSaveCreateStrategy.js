const { AutosaveConfigurationsPlanMode, AutosaveConfigurationsGoalMode} = require('../../../../models');

class AutoSaveCreateStrategy{
    async execute(data) {
        if(data.Source_Wallet != null){
        }

        if (data.mode === "goal"){ 
            await this.createGoalMode(data);
        } else if (data.mode === "plan") {
            await this.createPlanMode(data);
        } else {
            throw new Error("Invalid mode");
        }

        return true;
        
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