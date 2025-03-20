const askPriceService = require('../services/askPriceService');

class AskPriceController {
  async create(req, res) {
    try {
      const { metal } = req.params; // XAG, XAU, XPT
      const data = req.body;
      const newPrice = await askPriceService.create(metal, data);
      return res.status(201).json(newPrice);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const { metal } = req.params;
      const prices = await askPriceService.getAll(metal);
      return res.status(200).json(prices);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const { metal, id } = req.params;
      const price = await askPriceService.getOne(metal, id);
      if (!price) return res.status(404).json({ error: "Price not found" });
      return res.status(200).json(price);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async getLatest(req, res) {
    try {
        const { metal } = req.params;
        const latestPrice = await askPriceService.getLatest(metal);
        
        if (!latestPrice) return res.status(404).json({ error: "No records found" });

        return res.status(200).json(latestPrice);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
  }
  async getLatestForAll(req, res) {
    try {
      const latestPrices = await askPriceService.getLatestForAll();
      
      if (!latestPrices) return res.status(404).json({ error: "No records found" });

      return res.status(200).json(latestPrices);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
  
  async update(req, res) {
    try {
      const { metal, id } = req.params;
      const data = req.body;
      const updatedPrice = await askPriceService.update(metal, id, data);
      if (!updatedPrice) return res.status(404).json({ error: "Price not found" });
      return res.status(200).json(updatedPrice);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { metal, id } = req.params;
      const deletedPrice = await askPriceService.delete(metal, id);
      if (!deletedPrice) return res.status(404).json({ error: "Price not found" });
      return res.status(200).json({ message: "Price deleted successfully" });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new AskPriceController();
