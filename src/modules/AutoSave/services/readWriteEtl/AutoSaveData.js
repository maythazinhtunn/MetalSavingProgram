const path = require('path');
const xlsx = require('xlsx');
const fs = require('fs');
const WalletService = require('../../../Wallet/services/walletService');
const AutoSaveProcessor = require('../AutoSave');
const AutoSaveType = require('../AutoSaveType');

class AutoSaveData {
    constructor(data) {
        const target_dir = path.dirname(__dirname, '../');
        this.filepath = path.join(target_dir, '/data/AutosaveDataset.xlsx');
        this.outputfilepath = path.join(target_dir, '/data/AutosaveOutput.xlsx');
        this.jsonfilepath = path.join(target_dir, '/json/');
        console.log(this.filepath);
        console.log(this.jsonfilepath);
    }


    createWallet(){
        const workbook = xlsx.readFile(this.filepath);

        const sheet = workbook.Sheets['Wallet'];
        const data = xlsx.utils.sheet_to_json(sheet);
        const wallets = [];

        // Access specific columns
        data.forEach((row) => {
            wallets.push({
                Wallet_ID: row['Wallet_ID'],
                GSC_ID: row['GSC_ID'],
                Wallet_Name: row['Wallet_Name'],
                USD: row['USD'],
                SGD: row['SGD'],
                MYR: row['MYR'],
                XAU: row['XAU'],
                XAG: row['XAG'],
                XPT: row['XPT'],
                Open_Date: row['Open_Date'],
                Last_Updated: row['Last_Updated'],
                Update_Admin_ID: row['Update_Admin_ID'],
                Wallet_Status: row['Wallet_Status'],
                KYC_Status: row['KYC_Status'],
            });
        });

        for(let wallet of wallets) {
            WalletService.createWallet(wallet);
        }
        console.log("Wallet created successfully");
    }


    createAutoSavePlanMode(){
        const workbook = xlsx.readFile(this.filepath);

        const sheet = workbook.Sheets['Autosave Configuration Plan'];
        const data = xlsx.utils.sheet_to_json(sheet);
        const autoSavePlans = [];

        // Access specific columns
        data.forEach((row) => {
            autoSavePlans.push({
                Plan_ID: row['Plan_ID'],
                Plan_Name: row['Plan_Name'],
                Source_Wallet_ID: row['Source_Wallet'],
                Source_Unit: row['Source_Unit'],
                Source_Amount: row['Source_Amount'],
                Destination_Wallet_ID: row['Destination_Wallet_ID'],
                Target_Unit: row['Target_Unit'],
                Start_Date: row['Start_Date'],
                End_Date: row['End_Date'],
                Frequency : row['Frequency']
            });
        });

        for(let autosavePlan of autoSavePlans) {
            new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.CREATE)).process(autosavePlan);;
        }

        console.log("Plane Mode created successfully")
        return true;
    }

    writeToExcel(filePath, data, sheetName = 'Sheet1') {
        if (fs.existsSync(filePath)) {
            console.log(`File exists. Writing data to ${filePath}`);

            const workbook = xlsx.readFile(filePath);

            let worksheet = workbook.Sheets[sheetName];
            if (!worksheet) {
                worksheet = xlsx.utils.aoa_to_sheet([Object.keys(data[0])]); // Add headers if the sheet doesn't exist
                xlsx.utils.book_append_sheet(workbook, worksheet, sheetName);
            }

            // const existingData = xlsx.utils.sheet_to_json(worksheet);
            const updatedData = [...data];
            const updatedWorksheet = xlsx.utils.json_to_sheet(updatedData);
            workbook.Sheets[sheetName] = updatedWorksheet;
            xlsx.writeFile(workbook, filePath);
        } else {

            const workbook = xlsx.utils.book_new();
            const worksheet = xlsx.utils.json_to_sheet(data);
            xlsx.utils.book_append_sheet(workbook, worksheet, sheetName);
            xlsx.writeFile(workbook, filePath);
        }

        console.log(`Data written successfully to ${filePath}`);

    }

    writeEtl(){
        // this.writeToExcel(this.outputfilepath, newData, 'Wallet1')
    }
}


let autosave = new AutoSaveData();
// autosave.writeEtl();
// autosave.createWallet();
// autosave.createAutoSavePlanMode();