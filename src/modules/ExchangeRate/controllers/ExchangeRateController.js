const ExchangeRateService = require('../services/ExchangeRateService');

class ExchangeRateController {
  // Get all exchange rates
  async getAllExchangeRates(req, res) {
    try {
      const rates = await ExchangeRateService.getAllExchangeRates();
      res.json(rates);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get exchange rate by ID
  async getExchangeRateById(req, res) {
    try {
      const rate = await ExchangeRateService.getExchangeRateById(req.params.id);
      if (!rate) {
        return res.status(404).json({ message: 'Exchange rate not found' });
      }
      res.json(rate);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Create new exchange rate
  async createExchangeRate(req, res) {
    try {
      const newRate = await ExchangeRateService.createExchangeRate(req.body);
      res.status(201).json(newRate);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Update exchange rate
  async updateExchangeRate(req, res) {
    try {
      const updatedRate = await ExchangeRateService.updateExchangeRate(req.params.id, req.body);
      if (!updatedRate) {
        return res.status(404).json({ message: 'Exchange rate not found' });
      }
      res.json(updatedRate);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Delete exchange rate
  async deleteExchangeRate(req, res) {
    try {
      const deletedRate = await ExchangeRateService.deleteExchangeRate(req.params.id);
      if (!deletedRate) {
        return res.status(404).json({ message: 'Exchange rate not found' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // method to handle the request with metal unit filter
  async getAllByAssetFromUnit(req, res) {
    try {
      const { asset_from } = req.query;
      console.log("Asset_from", asset_from)
      const exchangeRates = await ExchangeRateService.getByAssetFromUnit(asset_from);
      
      if (!exchangeRates || exchangeRates.length === 0) {
        return res.status(404).json({ message: `No exchange rates found for asset from unit: ${asset_from}` });
      }
      
      res.json(exchangeRates);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // method to handle the request for the latest exchange rates
  async getLatestForAll(req, res) {
    try {
      const latestExchangeRates = await ExchangeRateService.transformExchangeRates();
      // const latestExchangeRates = await ExchangeRateService.getLatestForAll();
      
      if (!latestExchangeRates || latestExchangeRates.length === 0) {
        return res.status(404).json({ message: 'No live exchange rates found.' });
      }
      
      res.json(latestExchangeRates);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new ExchangeRateController();
