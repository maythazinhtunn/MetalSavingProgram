'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Transaction extends Model {
    static associate(models) {
      Transaction.belongsTo(models.Wallet, {
        foreignKey: "wallet_id",
        onDelete: "CASCADE",
      });

      Transaction.belongsTo(models.Auto_Save_User, {
        foreignKey: 'gsc_id',
        onDelete: 'CASCADE',
      });
    }
  }

  Transaction.init(
  {
    transaction_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    trade_id: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    gsc_id: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    wallet_id: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    dr_cr: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(15, 5),
      allowNull: false,
    },
    ref: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Transaction',
    tableName: 'transactions', // Updated table name to lowercase
    timestamps: true, // Adds `created_at` and `updated_at` fields
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
  );

  return Transaction;
}

