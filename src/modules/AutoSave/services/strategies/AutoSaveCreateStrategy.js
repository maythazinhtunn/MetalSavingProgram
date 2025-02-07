const { AutosaveConfigurationsPlanMode } = require('../../../../models');

class AutoSaveCreateStrategy{
    execute(data) {
        //TODO: check Wallet Id        
        if(data.Source_Wallet != null){
            //
        }

        const goalUnits = new Set(["XAU", "XAG", "XPT"]);
        const planUnits = new Set(["USD", "SGD"]);
        
        if (data.mode === "goal" || goalUnits.has(data.source_unit)) {
            this.createGoalMode(data);
        } else if (data.mode === "plan" || planUnits.has(data.source_unit)) {
            this.createPlanMode(data);
        } else {
            throw new Error("Invalid mode");
        }
        
    }

    createPlanMode(data){
        console.log("createPlanMode")
        //save it 
    }


    createGoalMode(data){
        console.log("createGoldMode")
        //save it
    }
    
}


module.exports = AutoSaveCreateStrategy;