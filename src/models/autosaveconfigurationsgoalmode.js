'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AutosaveConfigurationsGoalMode extends Model {
    static associate(models) {
      AutosaveConfigurationsGoalMode.belongsTo(models.Wallet, {
        targetKey: 'wallet_id',
        foreignKey: 'source_wallet_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });

      AutosaveConfigurationsGoalMode.belongsTo(models.Wallet, {
        targetKey: 'wallet_id',
        foreignKey: 'destination_wallet_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });

      AutosaveConfigurationsGoalMode.belongsTo(models.Auto_Save_User, {
        targetKey: 'gsc_id',
        foreignKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });
    }
  }

  AutosaveConfigurationsGoalMode.init(
    {
      plan_id: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      plan_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      source_wallet_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      destination_wallet_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      target_amount: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      start_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      frequency: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      remaining_frequency: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      total_collect: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
        defaultValue: 0.0,
      },
      status: {
        type: DataTypes.ENUM('active', 'suspended', 'stopped', 'completed'),
        allowNull: false,
        defaultValue: 'active',
      },
      gsc_id :{
        type: DataTypes.STRING(20),
        allowNull: true,
      }
    },
    {
      sequelize,
      modelName: 'AutosaveConfigurationsGoalMode',
      tableName: 'autosave_configurations_goal_mode', // Updated table name to lowercase and snake_case
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        async beforeValidate(instance) {
          if (!instance.plan_id) {
            const lastEntry = await AutosaveConfigurationsGoalMode.findOne({
              order: [['plan_id', 'DESC']], // Updated to lowercase and snake_case
            });

            let newId = 'GOAL000000001';
            if (lastEntry && lastEntry.plan_id) {
              const lastNumber = parseInt(lastEntry.plan_id.replace('GOAL', ''), 10);
              newId = `GOAL${String(lastNumber + 1).padStart(9, '0')}`;
            }

            instance.plan_id = newId; // Updated to lowercase and snake_case
          }
        },
      },
    }
  );

  return AutosaveConfigurationsGoalMode;
};