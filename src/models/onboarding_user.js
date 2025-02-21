'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class OnBoarding_Users extends Model {
    static associate(models) {
      // Define associations here (if any)
    }
  }

  OnBoarding_Users.init(
    {
      GSC_ID: {
        type: DataTypes.STRING(50),
        primaryKey: true,
        allowNull: false,
      },
      Username: {
        type: DataTypes.STRING(49),
        unique: true,
        allowNull: true,
      },
      Email: {
        type: DataTypes.STRING(99),
        unique: true,
        allowNull: false,
      },
      Password: {
        type: DataTypes.STRING(254),
        allowNull: false,
      },
      Phone_Number: {
        type: DataTypes.STRING(14),
        allowNull: true,
      },
      First_Name: {
        type: DataTypes.STRING(49),
        allowNull: true,
      },
      Last_Name: {
        type: DataTypes.STRING(49),
        allowNull: true,
      },
      Profile_Picture: {
        type: DataTypes.STRING(254),
        allowNull: true,
      },
      OTP: {
        type: DataTypes.STRING(5),
        allowNull: true,
      },
      OTP_Expires_At: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Password_Reset_Token: {
        type: DataTypes.STRING(254),
        allowNull: true,
      },
      Password_Reset_Expires: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Email_Verified_At: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Phone_Verified_At: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Two_Factor_Enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      Role: {
        type: DataTypes.STRING(19),
        defaultValue: 'user',
        allowNull: false,
      },
      Status: {
        type: DataTypes.STRING(19),
        defaultValue: 'pending',
        allowNull: false,
      },
      Is_Locked: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      Last_Login_At: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Failed_Login_Attempts: {
        type: DataTypes.INTEGER,
        defaultValue: -1,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'OnBoarding_Users',
      tableName: 'OnBoarding_Users',
      timestamps: true, 
      createdAt: 'Created_At',
      updatedAt: 'Updated_At',
      hooks: {
        beforeValidate: async (user, options) => {
          console.log("debuging")
          console.log(user)
          const lastUser = await OnBoarding_Users.findOne({
            order: [['GSC_ID', 'DESC']],
          });

          let newId = 'IND_00000000001';
          if (lastUser) {
            const lastId = lastUser.GSC_ID; 
            const numberPart = parseInt(lastId.split('_')[1], 10);
            newId = `IND_${String(numberPart + 1).padStart(11, '0')}`;
          }
          user.GSC_ID = newId;
        }
      }
    }
  );

  return OnBoarding_Users;
};