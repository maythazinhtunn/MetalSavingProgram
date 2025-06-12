'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Transaction extends Model {
    static associate(models) {
      Transaction.belongsTo(models.Wallet, {
        targetKey: 'wallet_id',
        foreignKey: 'wallet_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });

      Transaction.belongsTo(models.Auto_Save_User, {
        targetKey: 'gsc_id',
        foreignKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });

      Transaction.belongsTo(models.TransactionType, {
        foreignKey: 'transaction_type_id',
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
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
    unit: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: 'Unit of the transaction (e.g., USD, SGD, MYR, XAU, XAG)'
    },
    dr_cr: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(15, 5),
      allowNull: false,
    },
    transaction_type_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Reference to the transaction type'
    },
    ref: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    exchange_pair: {
      type: DataTypes.STRING(20),
      allowNull: true,
      comment: 'exchange_pair of the transaction, e.g., XAU/USD, USD/SGD'
    },
    exchange_rate: {
      type: DataTypes.DECIMAL(18, 8),
      allowNull: true,
      comment: 'Exchange rate at the time of the transaction'
    }

  },
  {
    sequelize,
    modelName: 'Transaction',
    tableName: 'transactions', // Updated table name to lowercase
    timestamps: true, // Adds `created_at` and `updated_at` fields
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['transaction_type_id'],
        name: 'idx_transaction_type_id'
      },
      {
        fields: ['gsc_id'],
        name: 'idx_gsc_id'
      },
      {
        fields: ['wallet_id'],
        name: 'idx_wallet_id'
      },
      {
        fields: ['trade_id'],
        name: 'idx_trade_id'
      },
      {
        fields: ['unit'],
        name: 'idx_unit'
      },
      {
        fields: ['dr_cr'],
        name: 'idx_dr_cr' 
      },
    ]       
  }
  );

  return Transaction;
}

