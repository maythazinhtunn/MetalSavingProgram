'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ExchangeRate10am extends Model {
    static associate(models) {
      // Foreign key association with Admin table for admin_id
      ExchangeRate10am.belongsTo(models.Auto_Save_User, {
        foreignKey: 'admin_id',
        targetKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
        });
    }
  }

  ExchangeRate10am.init(
    {
      exchange_rate_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      asset_from: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      asset_to: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      bid_price: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      ask_price: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      metal_unit: {
        type: DataTypes.STRING(10),
        allowNull: true, // Some records have NULL values
      },
      admin_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      }
    },
    {
      sequelize,
      modelName: 'ExchangeRate10am',
      tableName: 'exchange_rates_10am',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return ExchangeRate10am;
};
