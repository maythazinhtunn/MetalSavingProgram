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
        let autosave = await AutosaveConfigurationsPlanMode.create(data);
        return autosave;
    }


    async createGoalMode(data){
        let autosave = await AutosaveConfigurationsGoalMode.create(data);
        return autosave;
    }
    
}


module.exports = AutoSaveCreateStrategy;