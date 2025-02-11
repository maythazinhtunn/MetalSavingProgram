const path = require('path');
const xlsx = require('xlsx');
const fs = require('fs');
const moment = require('moment');
const WalletService = require('../../../Wallet/services/walletService');
const AutoSaveProcessor = require('../AutoSave');
const AutoSaveType = require('../AutoSaveType');
const StoragFeeSercies = require('../../../StorageFee/services/storageFeeServices');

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
                Open_Date: this.excelDateToISO(row['Open_Date']),
                Last_Updated: this.excelDateToISO(row['Last_Updated']),
                Update_Admin_ID: row['Update_Admin_ID'],
                Wallet_Status: row['Wallet_Status'],
                KYC_Status: row['KYC_Status'],
            });
        });

        for(let wallet of wallets) {
            WalletService.createWallet(wallet);
        }
        WalletService.createWallet({
            Wallet_ID: "WAL_9999999999",
            GSC_ID: "999999",
            Wallet_Name: "Primary Wallet",
            USD: 10000,
            SGD: 10000,
            MYR: 10000,
            XAU: 100,
            XAG: 100,
            XPT: 100,
            Open_Date: new Date(),
            Last_Updated: new Date(),
            Update_Admin_ID: null,
            Wallet_Status: 'Active',
            KYC_Status: 'Approved'  // Assuming all users are approved for KYC
        });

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
                Start_Date: this.excelDateToISO(row['Start_Date']),
                End_Date: this.excelDateToISO(row['End_Date']),
                Frequency : row['Frequency']
            });
        });

        for(let autosavePlan of autoSavePlans) {
            new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.CREATE)).process(autosavePlan);;
        }

        console.log("Plane Mode created successfully")
        return true;
    }


    async createStorageFee(){
        const workbook = xlsx.readFile(this.filepath);

        const sheet = workbook.Sheets['Storage Fee Configuration'];
        const data = xlsx.utils.sheet_to_json(sheet);
        const storageFees = [];

        // Access specific columns
        data.forEach((row) => {
            storageFees.push({
                Wallet_ID: row['Wallet_ID'],
                Unit: row['Unit'],
                Source_Wallet_ID: row['Source_Wallet_ID'],
                Source_Unit: row['Source_Unit'],
                Rate: row['Rate'],
            });
        });

        for(let storageFee of storageFees){
            await StoragFeeSercies.createStorageFeeConfiguration(storageFee);
        }
        console.log("created storage fee configuration");
    }

    excelDateToISO(excelSerial) {
        const millisecondsPerDay = 86400000;
        const excelEpoch = new Date(1899, 11, 30); // Excel starts from 1899-12-30
        const jsDate = new Date(excelEpoch.getTime() + excelSerial * millisecondsPerDay);
        return jsDate.toISOString().slice(0, 19).replace("T", " "); // Format: YYYY-MM-DD HH:mm:ss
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
autosave.createStorageFee();
// autosave.writeEtl();
autosave.createWallet();
autosave.createAutoSavePlanMode();