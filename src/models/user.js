'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Define associations here (if any)
    }
  }

  User.init(
    {
      Id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      Username: {
        type: DataTypes.STRING(50),
        unique: true,
        allowNull: true,
      },
      Email: {
        type: DataTypes.STRING(100),
        unique: true,
        allowNull: false,
      },
      Password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      Phone_Number: {
        type: DataTypes.STRING(15),
        allowNull: true,
      },
      First_Name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      Last_Name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      Profile_Picture: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      OTP: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      OTP_Expires_At: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      Password_Reset_Token: {
        type: DataTypes.STRING(255),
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
        type: DataTypes.STRING(20),
        defaultValue: 'user',
        allowNull: false,
      },
      Status: {
        type: DataTypes.STRING(20),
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
        defaultValue: 0,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'Users',
      timestamps: true, 
      createdAt: 'Created_At',
      updatedAt: 'Updated_At',
    }
  );

  return User;
};
