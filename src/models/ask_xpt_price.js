'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Ask_XPT_Price extends Model {
    static associate(models) {
      // Assuming the association with Auto_Save_User is the same for Ask_XPT_Price
      Ask_XPT_Price.belongsTo(models.Auto_Save_User, {
        foreignKey: 'admin_id',
        targetKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      });
    }
  }

  Ask_XPT_Price.init(
    {
      ask_xpt_price_id: {
        type: DataTypes.STRING(20),
        primaryKey: true,
      },
      unit: {
        type: DataTypes.STRING(5),
        allowNull: false,
      },
      usd: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      sgd: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
      },
      admin_id: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Ask_XPT_Price',
      tableName: 'ask_xpt_price',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeValidate: async (ask_xpt_price, options) => {
          // Generate a new ask_xpt_price_id if not already set
          if (!ask_xpt_price.ask_xpt_price_id) {
            const lastRecord = await Ask_XPT_Price.findOne({
              order: [['ask_xpt_price_id', 'DESC']],
            });

            let newId = 'ASK_XPT_0000000001';
            if (lastRecord) {
              const lastId = lastRecord.ask_xpt_price_id;
              const numberPart = parseInt(lastId.split('_')[2], 10);
              newId = `ASK_XPT_${String(numberPart + 1).padStart(10, '0')}`;
            }
            ask_xpt_price.ask_xpt_price_id = newId;
          }
        },
      },
    }
  );

  return Ask_XPT_Price;
};
