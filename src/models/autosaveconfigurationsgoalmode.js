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
      Destination_Wallet_ID: {
        type: DataTypes.STRING(20),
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
      Status: {
        type: DataTypes.ENUM('active', 'suspended', 'stopped', 'completed'),
        allowNull: false,
        defaultValue: 'active',
      },
      Remaining_Frequency: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      Total_Collect: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
        defaultValue: 0.0
      },
    },
    {
      sequelize,
      modelName: "AutosaveConfigurationsGoalMode",
      tableName: "Autosave_Configurations_Goal_Mode",
      timestamps: true,
      hooks: {
        async beforeValidate(instance) {
          if (!instance.Plan_ID) {
            const lastEntry = await AutosaveConfigurationsGoalMode.findOne({
              order: [["Plan_ID", "DESC"]],
            });

            let newId = "GOAL000000001";
            if (lastEntry && lastEntry.Plan_ID) {
              const lastNumber = parseInt(lastEntry.Plan_ID.replace("GOAL", ""), 10);
              newId = `GOAL${String(lastNumber + 1).padStart(9, "0")}`;
            }

            instance.Plan_ID = newId;
          }
        },
      }
    }
  );

  return AutosaveConfigurationsGoalMode;
};
