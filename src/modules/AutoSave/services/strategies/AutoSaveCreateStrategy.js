const { AutosaveConfigurationsPlanMode, AutosaveConfigurationsGoalMode} = require('../../../../models');

class AutoSaveCreateStrategy{
    async execute(data) {
        if(data.Source_Wallet != null){
        }

        let autosave;
        if (data.mode === "goal"){ 
            autosave = await this.createGoalMode(data);
        } else if (data.mode === "plan") {
            autosave = await this.createPlanMode(data);
        } else {
            throw new Error("Invalid mode");
        }

        return autosave;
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