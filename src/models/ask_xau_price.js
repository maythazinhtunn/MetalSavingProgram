'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Ask_XAU_Price extends Model {
    static associate(models) {
      Ask_XAU_Price.belongsTo(models.Auto_Save_User, {
        foreignKey: 'admin_id',
        targetKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });
    }
  }

  Ask_XAU_Price.init(
    {
      ask_xau_price_id: {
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
      modelName: 'Ask_XAU_Price',
      tableName: 'ask_xau_price',
      timestamps: true, 
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeValidate: async (ask_xau_price, options) => {
          // Generate a new ask_xau_price_id if not already set
          if (!ask_xau_price.ask_xau_price_id) {
            const lastRecord = await Ask_XAU_Price.findOne({
              order: [['ask_xau_price_id', 'DESC']],
            });

            let newId = 'ASK_XAU_0000000001';
            if (lastRecord) {
              const lastId = lastRecord.ask_xau_price_id;
              const numberPart = parseInt(lastId.split('_')[2], 10);
              newId = `ASK_XAU_${String(numberPart + 1).padStart(10, '0')}`;
            }
            ask_xau_price.ask_xau_price_id = newId;
          }
        },
      },
    }
  );

  return Ask_XAU_Price;
};