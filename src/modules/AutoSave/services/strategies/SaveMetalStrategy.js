

class SaveMetalStrategy{

    execute(data) {
        let isWeekendOrHoliday = this.isWeekendOrHoliday();

        //check current day is weekend or holiday
        if(isWeekendOrHoliday.isHoliday || isWeekendOrHoliday.isWeekend){
            console.log("Cannot save metal plan, it's weekend or holiday")
            return;
        }

        //get the Auto Save data
        let availablePlaneBaseAutoSave = this.getAvailablePlaneBaseAutoSave();
        let availableGoalBaseAutoSave = this.getAvailableGoalBaseAutoSave();

        if(availablePlaneBaseAutoSave.length == 0 && availableGoalBaseAutoSave.length == 0){
            console.log("No available metal plan or goal")
            return;
        }

        //loop the availablePlanBaseAutoSave and availableGoalBaseAutoSave for of loop
        for(let i = 0; i < availablePlaneBaseAutoSave.length; i++){
            this.saveMetalPlan(availablePlaneBaseAutoSave[i]);
        }

        for(let i = 0; i < availableGoalBaseAutoSave.length; i++){
            this.saveMetalGoal(availableGoalBaseAutoSave[i]);
        }
    }

    saveMetalPlan(autoSave){
        let daily_save_amount = autoSave.source_amount / autoSave.frequency;
        let currency = autoSave.source_unit;
        if(currency == 'USD'){
            daily_save_amount = daily_save_amount * this.price.SGD    
        }
        
        let daily_save_amount_oz;
        if(autoSave.target_unit == 'XAU') {
            daily_save_amount_oz = daily_save_amount / this.price["XAUSGD.GSW"];
        }else if(autoSave.target_unit == 'XAG'){
            daily_save_amount_oz = daily_save_amount / this.price["XAGSGD.GSW"];
        }else if(autoSave.target_unit == 'XPT'){
            daily_save_amount_oz = daily_save_amount / this.price["XPTSGD.GSW"];
        }
        console.log(daily_save_amount_oz);
        //TODO: run transaction
        


    }

    saveMetalGoal(autoSave){
        let daily_save_amount_oz = autoSave.target_amount / autoSave.frequency

        let daily_save_amount_sgd = daily_save_amount_oz * this.price["XAUSGD.GSW"]
        let daily_save_amount_usd = daily_save_amount_sgd / this.price.SGD;

        //TODO: run transaction

    }


    getAvailablePlaneBaseAutoSave(){
        return [
            {
                "plan_id": "PLN00001",
                "plan_name": "to buy car",
                "source_wallet_id": "WAL_100001",
                "source_unit": "SGD",
                "source_amount": "10000",
                "destinatdestination_wallet_id": "WAL_100001",
                "target_unit": "XAU",
                "start_date": new Date(),
                "end_date": new Date(),
                "frequency": 1,
            },
            {
                "plan_id": "PLN00002",
                "plan_name": "to buy hosue",
                "source_wallet_id": "WAL_100001",
                "source_unit": "SGD",
                "source_amount": "100",
                "destinatdestination_wallet_id": "WAL_100001",
                "target_unit": "XPT",
                "start_date": new Date(),
                "end_date": new Date(),
                "frequency": 1,
            },
        ]
    }


    getAvailableGoalBaseAutoSave(){
        return [
            {
                "plan_id": "PLN00001",
                "plan_name": "to buy hosue",
                "source_wallet_id": "WAL_100001",
                "source_unit": "XPT",
                "destinatdestination_wallet_id": "WAL_100001",
                "target_unit": "XPT",
                "target_amount": "100",
                "start_date": new Date(),
                "end_date": new Date(),
                "frequency": 20,
            },
        ]
    }


    isWeekendOrHoliday() {
        const holidayList = ["2025-02-12", "2025-04-17", "2025-12-25"];
        const today = new Date();
        const dayOfWeek = today.getDay(); 
        const todayDateString = today.toISOString().split('T')[0];

        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
        const isHoliday = holidayList.includes(todayDateString);

        return {
            isWeekend,
            isHoliday
        };
    }

    get10AmPrices(){
        this.price =  {
            "XAUSGD.GSW": 3883.93,
            "XAGSGD.GSW":44.38,
            "XPTSGD.GSW": 1355.78,
            "XAUUSD.GSW": 2876.98,
            "XAGUSD.GSW":32.874,
            "XPTUSD.GSW": 1004.2814,
            "SGD": 1.35
        }
    }
}


let save = new SaveMetalStrategy();
save.get10AmPrices();

save.execute({});

module.exports = SaveMetalStrategy;