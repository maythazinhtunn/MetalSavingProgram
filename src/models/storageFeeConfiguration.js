'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Storage_Fee_Configuration extends Model {
    static associate(models) {
      // Define associations here
      Storage_Fee_Configuration.belongsTo(models.Wallet, {
        foreignKey: 'Wallet_ID',
        as: 'wallet',
      });
    }
  }

  Storage_Fee_Configuration.init(
    {
      Wallet_ID: {
        type: DataTypes.STRING(20),
        primaryKey: true,
      },
      Unit: {
        type: DataTypes.STRING(10),
        primaryKey: true,
      },
      Source_Wallet_ID: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      Source_Unit: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },
      Rate: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false,
        validate: {
          isLessThanOne(value) {
            if (value >= 1) {
              throw new Error('Rate must be less than 1.');
            }
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'Storage_Fee_Configuration',
      tableName: 'Storage_Fee_Configuration',
      timestamps: true,
    },
  );

  return Storage_Fee_Configuration;
};
