const storageFeeConfigurationService = require('../services/storageFeeServices');

class StorageFeeConfigurationController {
  async create(req, res) {
    try {
      const data = await storageFeeConfigurationService.createStorageFeeConfiguration(req.body);
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async collect(req, res) {
    try {
      const data = await storageFeeConfigurationService.collectStorageFeesConfiguration();
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const {page, pageSize} = req.query;
      const data = await storageFeeConfigurationService.getAllStorageFeeConfigurations(page, pageSize);
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const { walletId, unit } = req.params;
      const data = await storageFeeConfigurationService.getStorageFeeConfigurationById(walletId, unit);
      if (data) {
        res.status(200).json(data);
      } else {
        res.status(404).json({ error: 'Record not found' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { walletId, unit } = req.params;
      const data = await storageFeeConfigurationService.updateStorageFeeConfiguration(walletId, unit, req.body);
      if (data) {
        res.status(200).json(data);
      } else {
        res.status(404).json({ error: 'Record not found' });
      }
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { walletId, unit } = req.params;
      await storageFeeConfigurationService.deleteStorageFeeConfiguration(walletId, unit);
      res.status(204).json({ result: true, message: "Successfully deleted the storage fee"});
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new StorageFeeConfigurationController();
