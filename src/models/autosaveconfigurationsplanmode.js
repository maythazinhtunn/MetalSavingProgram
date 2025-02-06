"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class AutosaveConfigurationsPlanMode extends Model {
    static associate(models) {
      AutosaveConfigurationsPlanMode.belongsTo(models.Wallet, {
        foreignKey: "Source_Wallet_ID",
        as: "SourceWallet",
        onDelete: "CASCADE",
      });

      AutosaveConfigurationsPlanMode.belongsTo(models.Wallet, {
        foreignKey: "Destination_Wallet_ID",
        as: "DestinationWallet",
        onDelete: "CASCADE",
      });
    }
  }

  AutosaveConfigurationsPlanMode.init(
    {
      Plan_ID: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      Plan_Name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      Source_Wallet_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      Source_Unit: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      Source_Amount: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      Destination_Wallet_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      Target_Unit: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      Start_Date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      End_Date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      Frequency: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "AutosaveConfigurationsPlanMode",
      tableName: "Autosave_Configurations_Plan_Mode",
      timestamps: true, // Adds `createdAt` and `updatedAt`
    }
  );

  return AutosaveConfigurationsPlanMode;
};
