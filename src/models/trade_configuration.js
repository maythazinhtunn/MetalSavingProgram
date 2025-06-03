'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class TradeConfiguration extends Model {
    static associate(models) {
      // No associations for now
    }
  }

  TradeConfiguration.init(
    {
      config_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      action: {
        type: DataTypes.STRING(10), // e.g., 'buy', 'sell'
        allowNull: false,
      },
      metal: {
        type: DataTypes.STRING(10), // e.g., 'xau'
        allowNull: false,
      },
      currency: {
        type: DataTypes.STRING(10), // e.g., 'usd', 'sgd'
        allowNull: false,
      },
      value: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'TradeConfiguration',
      tableName: 'trade_configurations',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return TradeConfiguration;
};
