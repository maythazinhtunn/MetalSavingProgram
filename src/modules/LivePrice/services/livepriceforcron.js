const liveprice = require('./liveprice')

const  wirtePirece = async () => {
    await liveprice.writeDataToFile();
}

wirtePirece();