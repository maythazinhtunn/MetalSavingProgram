const storageFeeConfigurationService = require('../services/storageFeeServices');

class StorageFeeConfigurationController {
  async create(req, res) {
    try {
      const data = await storageFeeConfigurationService.createStorageFees(req.body);
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async collect(req, res) {
    try {
      const data = await storageFeeConfigurationService.collectStorageFees();
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async execute(req, res) {
    try {
      const data = await storageFeeConfigurationService.executeStorageFees();
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async revertStorageFee(req, res) {
    try {

      const { wallet_id } = req.params;
      const storageFees = req.body;
      console.log("WalletID:", wallet_id)
      console.log("StorageFee:", storageFees)
  
      if (!Array.isArray(storageFees) || storageFees.length === 0) {
        return res.status(400).json({ error: 'Invalid storagefee list' });
      }
  
      // Ensure the correct variable is passed to the service
      const result = await storageFeeConfigurationService.revertStorageFee(wallet_id, storageFees);
  
      return res.status(200).json({ success: true, data: result });
    } catch (error) {
      console.error(`Error reverting storage fees transactions: ${error.message}`);
      return res.status(500).json({ error: error.message });
    }
  }
  
    
  async getAll(req, res) {
    try {
      const {page, pageSize} = req.query;
      const data = await storageFeeConfigurationService.getAllStorageFees(page, pageSize);
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getOne(req, res) {
    try {
      const { wallet_id } = req.params;
      const data = await storageFeeConfigurationService.getStorageFee({wallet_id});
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
      const { wallet_id } = req.params;
      const filters = { wallet_id };
      const updateData = req.body;
      const data = await storageFeeConfigurationService.updateStorageFee(filters, updateData);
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
      const { wallet_id } = req.params;
      const filters = {wallet_id}
      await storageFeeConfigurationService.deleteStorageFee(filters);
      res.status(204).json({ result: true, message: "Successfully deleted the storage fee"});
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new StorageFeeConfigurationController();
