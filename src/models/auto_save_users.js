'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Auto_Save_User extends Model {
    static associate(models) {
      // Define associations here (if any)
    }
  }

  Auto_Save_User.init(
    {
      gsc_id: {
        type: DataTypes.STRING(50),
        primaryKey: true,
        allowNull: false,
      },
      username: {
        type: DataTypes.STRING(49),
        unique: true,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(99),
        unique: true,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING(254),
        allowNull: false,
      },
      phone_number: {
        type: DataTypes.STRING(14),
        allowNull: true,
      },
      first_name: {
        type: DataTypes.STRING(49),
        allowNull: true,
      },
      last_name: {
        type: DataTypes.STRING(49),
        allowNull: true,
      },
      profile_picture: {
        type: DataTypes.STRING(254),
        allowNull: true,
      },
      otp: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      otp_expires_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      password_reset_token: {
        type: DataTypes.STRING(254),
        allowNull: true,
      },
      password_reset_expires: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      email_verified_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      phone_verified_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      two_factor_enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      role: {
        type: DataTypes.STRING(19),
        defaultValue: 'user',
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING(19),
        defaultValue: 'pending',
        allowNull: false,
      },
      is_locked: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      last_login_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      failed_login_attempts: {
        type: DataTypes.INTEGER,
        defaultValue: -1,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Auto_Save_User',
      tableName: 'auto_save_users',
      timestamps: true, 
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeValidate: async (auto_save_users, options) => {
          console.log("debuging")
          console.log(auto_save_users)
          const lastUser = await Auto_Save_User.findOne({
            order: [['gsc_id', 'DESC']],
          });

          let newId = 'IND_00000000001';
          if (lastUser) {
            const lastId = lastUser.gsc_id; 
            const numberPart = parseInt(lastId.split('_')[1], 10);
            newId = `IND_${String(numberPart + 1).padStart(11, '0')}`;
          }
          auto_save_users.gsc_id = newId;
        }
      }
    }
  );

  return Auto_Save_User;
};