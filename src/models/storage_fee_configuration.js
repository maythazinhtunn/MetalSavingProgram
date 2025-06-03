'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Storage_Fee_Configuration extends Model {
    static associate(models) {
      // Define associations here
      Storage_Fee_Configuration.belongsTo(models.Wallet, {
        targetKey: 'wallet_id',
        foreignKey: 'wallet_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });
    }
  }

  Storage_Fee_Configuration.init(
    {
      wallet_id: {
        type: DataTypes.STRING(20),
        primaryKey: true,
      },
      source_wallet_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      fees_collected_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      total_fees_due: {
        type: DataTypes.DECIMAL(15, 12),
        allowNull: false,
        defaultValue: 0.0,
      },
      rate: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
        validate: {
          isLessThanOne(value) {
            if (value >= 1) {
              throw new Error('Rate must be less than 1.');
            }
          },
        },
      },
      storage_cache: {
        type: DataTypes.JSON,  // JSON data type
        allowNull: true,
        defaultValue: [],  // Default to an empty array
      },
    },
    {
      sequelize,
      modelName: 'Storage_Fee_Configuration',
      tableName: 'storage_fee_configuration',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  );

  return Storage_Fee_Configuration;
};
