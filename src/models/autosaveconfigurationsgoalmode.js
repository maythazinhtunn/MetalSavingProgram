"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class AutosaveConfigurationsGoalMode extends Model {
    static associate(models) {
      AutosaveConfigurationsGoalMode.belongsTo(models.Wallet, {
        foreignKey: "Source_Wallet_ID",
        as: "SourceWallet",
        onDelete: "CASCADE",
      });

      AutosaveConfigurationsGoalMode.belongsTo(models.Wallet, {
        foreignKey: "Destination_Wallet_ID",
        as: "DestinationWallet",
        onDelete: "CASCADE",
      });
    }
  }

  AutosaveConfigurationsGoalMode.init(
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
      Destination_Wallet_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      Target_Unit: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      Target_Amount: {
        type: DataTypes.DECIMAL(15, 5),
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
      modelName: "AutosaveConfigurationsGoalMode",
      tableName: "Autosave_Configurations_Goal_Mode",
      timestamps: true, // Adds `createdAt` and `updatedAt`
    }
  );

  return AutosaveConfigurationsGoalMode;
};
