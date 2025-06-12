'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class TransactionType extends Model {
    static associate(models) {
      // TransactionType can have many Transactions
      TransactionType.hasMany(models.Transaction, {
        foreignKey: 'transaction_type_id',
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT', // Prevent deletion if transactions exist
      });
    }
  }

  TransactionType.init(
  {
    transaction_type_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    type_code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      comment: 'Unique code for transaction type (e.g., DEPOSIT, WITHDRAWAL, TRANSFER)'
    },
    type_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      comment: 'Human-readable name for the transaction type'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Detailed description of the transaction type'
    }
  },
  {
    sequelize,
    modelName: 'TransactionType',
    tableName: 'transaction_types',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['type_code'],
        unique: true
      }, 
      {
        fields: ['description'],
        name: 'idx_description'
      },
      {
        fields: ['type_name'],
        name: 'idx_type_name'
      },
    ]
  }
  );

  return TransactionType;
} 