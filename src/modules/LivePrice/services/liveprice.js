

const mysql = require('mysql');
const moment = require('moment-timezone');
const fs = require('fs');
const path = require('path');

class LivePrice {

    constructor(){
        this.con = mysql.createPool({
            host: 'mt4.ch6jq4uqsgwc.ap-southeast-1.rds.amazonaws.com',
            user: 'gsc',
            password: 'Xr!v^SLqE8GT',
            database: 'mt4',
            debug: false,
        });
        this.filename = path.join(__dirname, 'prices.log');
    }

    async getLivePrice(metal_unit="oz") {
        const prices = await this.getConnection("SELECT * FROM MT4_PRICES WHERE SYMBOL IN ('XAUUSD.GSW','XAGUSD.GSW','XPTUSD.GSW','USDSGD.GS')");
        
        // Convert timezone to Singapore and transform the data
        const transformedPrices = this.transformPrices(prices);
        
        const timestamp = moment().tz('Asia/Singapore').format('YYYY-MM-DD HH:mm:ss');
        transformedPrices['time'] = timestamp;
        console.log(transformedPrices);
        return transformedPrices;
    }

    async getConnection(query) {
        return new Promise((resolve, reject) => {
            this.con.getConnection(function(err, connection) {
                if (err) {
                    return reject(err);
                }
                connection.query(query, function (err, result, fields) {
                    if (err) {
                        connection.release();
                        return reject(err);
                    }
                    resolve(result);
                    connection.release();
                });
            });
        });
    }

    transformPrices(prices) {
        const transformed = {};

        // Find the USDSGD.GS rate
        const usdsgdRate = prices.find(price => price.SYMBOL === 'USDSGD.GS');
        if (!usdsgdRate) {
            throw new Error('USDSGD.GS rate not found');
        }

        const usdsgdMidPrice = (usdsgdRate.BID + usdsgdRate.ASK) / 2;

        prices.forEach(price => {
            const symbol = price.SYMBOL;
            const bid = price.BID;
            const ask = price.ASK;

            // Calculate the mid price
            const midPrice = (bid + ask) / 2;

            // Convert time to Singapore time
            const time = moment(price.TIME).tz('Asia/Singapore').format('YYYY-MM-DD HH:mm:ss');
            const modifyTime = moment(price.MODIFY_TIME).tz('Asia/Singapore').format('YYYY-MM-DD HH:mm:ss');

            // Store the mid price for the original symbol
            transformed[symbol] = midPrice;

            // Calculate and store SGD prices for XAU, XAG, and XPT
            if (symbol === 'XAUUSD.GSW') {
                transformed['XAUSGD.GSW'] = midPrice * usdsgdMidPrice;
            } else if (symbol === 'XAGUSD.GSW') {
                transformed['XAGSGD.GSW'] = midPrice * usdsgdMidPrice;
            } else if (symbol === 'XPTUSD.GSW') {
                transformed['XPTSGD.GSW'] = midPrice * usdsgdMidPrice;
            }
        });

        return transformed;
    }


    async writeDataToFile() {
        const newData = await this.getLivePrice(); // This returns an object

        if (typeof newData !== 'object' || Array.isArray(newData)) {
            console.error('Invalid data format. Expected an object.');
            return;
        }

        let existingData = [];

        // Read existing data if the file exists
        if (fs.existsSync(this.filename)) {
            try {
                const fileContent = fs.readFileSync(this.filename, 'utf8');
                existingData = JSON.parse(fileContent) || [];
                if (!Array.isArray(existingData)) {
                    existingData = [];
                }
            } catch (err) {
                console.error('Error parsing existing file data:', err);
                existingData = [];
            }
        }

        // Push new object to the array
        existingData.push(newData);

        // Write back to file
        fs.writeFileSync(this.filename, JSON.stringify(existingData, null, 2), 'utf8');
        console.log(`Data written to ${this.filename} successfully.`);
    }

    async readDataFromFile() {
        try {
            if (!(await fs.promises.stat(this.filename).catch(() => false))) {
                console.log(`File ${this.filename} does not exist.`);
                return [];
            }
    
            const fileContent = await fs.promises.readFile(this.filename, 'utf8');
            if (!fileContent.trim()) {
                console.log('File is empty.');
                return [];
            }
    
            const data = JSON.parse(fileContent);
            if (!Array.isArray(data)) {
                console.error('Invalid file format: Expected an array.');
                return [];
            }
    
            return data[data.length - 1];
        } catch (err) {
            console.error('Error reading file:', err);
            return [];
        }
    }
    

}


module.exports = new LivePrice();
