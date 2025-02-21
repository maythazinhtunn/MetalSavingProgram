'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Wallet extends Model {
    static associate(models) {
       Wallet.belongsTo(models.OnBoarding_Users, {
        foreignKey: 'GSC_ID',
        targetKey: 'GSC_ID',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });
    }
  }

  Wallet.init(
    {
      Wallet_ID: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      GSC_ID: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      Wallet_Name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      USD: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      SGD: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      MYR: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      XAU: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      XAG: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      XPT: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      Open_Date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Last_Updated: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Update_Admin_ID: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      Wallet_Status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      KYC_Status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Wallet',
      tableName: 'Wallets',
      timestamps: true, 
      hooks: {
        beforeValidate: async (wallet, options) => {
          const lastWallet = await Wallet.findOne({
            order: [['Wallet_ID', 'DESC']],
          });
          let newId = 'WAL_0000000001';
          if (lastWallet) {
            const lastId = lastWallet.Wallet_ID;
            const numberPart = parseInt(lastId.split('_')[1], 10);
            newId = `WAL_${String(numberPart + 1).padStart(10, '0')}`;
          }
          wallet.Wallet_ID = newId;
        }
      }
    }
  );

  return Wallet;
};