'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Wallet extends Model {
    static associate(models) {
      // Define associations here (if any)
    }
  }

  Wallet.init(
    {
      Wallet_ID: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      GSC_ID: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      Wallet_Name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      USD: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      SGD: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      MYR: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      XAU: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      XAG: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      XPT: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      Open_Date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Last_Updated: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Update_Admin_ID: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      Wallet_Status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      KYC_Status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Wallet',
      tableName: 'Wallets', // Optional: Explicitly define the table name
      timestamps: true, // Adds `createdAt` and `updatedAt` fields
    }
  );

  return Wallet;
};