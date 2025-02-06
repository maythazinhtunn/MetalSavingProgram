"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class StorageFeeConfiguration extends Model {
    static associate(models) {
      StorageFeeConfiguration.belongsTo(models.Wallet, {
        foreignKey: "Wallet_ID",
        as: "Wallet",
        onDelete: "CASCADE",
      });
    }
  }

  StorageFeeConfiguration.init(
    {
      Wallet_ID: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      Unit: {
        type: DataTypes.STRING(10),
        primaryKey: true,
        allowNull: false,
      },
      Source_Wallet_ID: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      Source_Unit: {
        type: DataTypes.STRING(10),
        allowNull: true,
      },
      Rate: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
        validate: {
          max: 1, // Ensure Rate < 1
        },
      },
    },
    {
      sequelize,
      modelName: "StorageFeeConfiguration",
      tableName: "Storage_Fee_Configuration",
      timestamps: true,
    }
  );

  return StorageFeeConfiguration;
};
