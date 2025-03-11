'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Wallet extends Model {
    static associate(models) {
      Wallet.belongsTo(models.Auto_Save_User, {
        foreignKey: 'gsc_id',
        targetKey: 'gsc_id',
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL', 
      });
    }
  }

  Wallet.init(
    {
      wallet_id: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      gsc_id: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      wallet_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      unit: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      balance: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: true,
      },
      update_admin_id: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      wallet_status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      kyc_status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Wallet',
      tableName: 'wallets',
      timestamps: true, 
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeValidate: async (wallet, options) => {
          const lastWallet = await Wallet.findOne({
            order: [['wallet_id', 'DESC']],
          });
          let newId = 'WAL_0000000001';
          if (lastWallet) {
            const lastId = lastWallet.wallet_id;
            const numberPart = parseInt(lastId.split('_')[1], 10);
            newId = `WAL_${String(numberPart + 1).padStart(10, '0')}`;
          }
          wallet.wallet_id = newId;
        }
      }
    }
  );

  return Wallet;
};