'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Transaction extends Model {
    static associate(models) {
      Transaction.belongsTo(models.Wallet, {
        foreignKey: "Wallet_ID",
        onDelete: "CASCADE",
      });
    }
  }

  Transaction.init(
  {
      Transaction_ID: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      Trade_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      Timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      User_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      Wallet_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      DR_CR: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      Unit: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      Amount: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      Ref: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
  },
  {
    sequelize,
    modelName: 'Transaction',
    tableName: 'Transactions', // Optional: Explicitly define the table name
    timestamps: true, // Adds `createdAt` and `updatedAt` fields
  }
  );

  return Transaction;
}

