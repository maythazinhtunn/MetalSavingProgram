'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AutosaveConfigurationsPlanMode extends Model {
    static associate(models) {
      // Association with Wallet (source wallet)
      AutosaveConfigurationsPlanMode.belongsTo(models.Wallet, {
        targetKey: 'wallet_id',
        foreignKey: 'source_wallet_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });

      // Association with Wallet (destination wallet)
      AutosaveConfigurationsPlanMode.belongsTo(models.Wallet, {
        targetKey: 'wallet_id',
        foreignKey: 'destination_wallet_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });

      // Association with User (gsc_id)
      AutosaveConfigurationsPlanMode.belongsTo(models.Auto_Save_User, {
        targetKey: 'gsc_id',
        foreignKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });
    }
  }

  AutosaveConfigurationsPlanMode.init(
    {
      plan_id: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      plan_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      source_wallet_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      source_amount: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      destination_wallet_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      frequency: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'suspended', 'stopped', 'completed'),
        allowNull: false,
        defaultValue: 'active',
      },
      remaining_frequency: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      total_collect: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
        defaultValue: 0.0,
      },
      gsc_id: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'AutosaveConfigurationsPlanMode',
      tableName: 'autosave_configurations_plan_mode', 
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        async beforeValidate(instance) {
          if (!instance.plan_id) {
            const lastEntry = await AutosaveConfigurationsPlanMode.findOne({
              order: [['plan_id', 'DESC']], 
            });

            let newId = 'PLAN000000001';
            if (lastEntry && lastEntry.plan_id) {
              const lastNumber = parseInt(lastEntry.plan_id.replace('PLAN', ''), 10);
              newId = `PLAN${String(lastNumber + 1).padStart(9, '0')}`;
            }

            instance.plan_id = newId;
          }
        },
      },
    }
  );

  return AutosaveConfigurationsPlanMode;
};