const tradeConfigurationService = require('../services/tradeConfigurationService');

module.exports = {
  getAllConfigurations: async (req, res) => {
    try {
      const configs = await tradeConfigurationService.getAllConfigurations();
      res.status(200).json(configs);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  createConfiguration: async (req, res) => {
    try {
      const config = await tradeConfigurationService.createConfiguration(req.body);
      res.status(201).json(config);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  updateConfiguration: async (req, res) => {
    try {
      const updated = await tradeConfigurationService.updateConfiguration(req.params.id, req.body);
      res.status(200).json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  deleteConfiguration: async (req, res) => {
    try {
      await tradeConfigurationService.deleteConfiguration(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  getFilteredConfigurations: async (req, res) => {
    try {
      const filters = req.query; // expects query params like ?category=premium_price&action=buy
      const results = await tradeConfigurationService.getFilteredConfigurations(filters);
      res.status(200).json(results);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};
