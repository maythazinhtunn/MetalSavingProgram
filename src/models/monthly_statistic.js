'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class MonthlyStatistic extends Model {
        static associate(models) {
            MonthlyStatistic.belongsTo(models.Wallet, {
            targetKey: 'wallet_id',
            foreignKey: 'wallet_id',
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL', 
        });

        MonthlyStatistic.belongsTo(models.Auto_Save_User, {
            targetKey: 'gsc_id',
            foreignKey: 'gsc_id',
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL', 
        });

        MonthlyStatistic.belongsTo(models.TransactionType, {
            foreignKey: 'transaction_type_id',
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT',
        });
    }
}

    MonthlyStatistic.init(
  {
    monthly_statistic_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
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
    transaction_type_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Reference to the transaction type'
    },
    amount: {
      type: DataTypes.DECIMAL(15, 5),
      allowNull: false,
      defaultValue: 0,
      comment: 'balance'
    },
  },
  {
    sequelize,
    modelName: 'MonthlyStatistic',
    tableName: 'monthly_statistics',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        fields: ['gsc_id'],
        name: 'idx_gsc_id'
      },
      {
        fields: ['wallet_id'],
        name: 'idx_wallet_id'
      },
      {
        fields: ['transaction_type_id'],
        name: 'idx_transaction_type_id'
      },
    ]
  }
  );

  return MonthlyStatistic;
} 