'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Users', {
      Id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      Username: {
        type: Sequelize.STRING(50),
        unique: true,
      },
      Email: {
        type: Sequelize.STRING(100),
        unique: true,
        allowNull: false,
      },
      Password: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      Phone_Number: {
        type: Sequelize.STRING(15),
      },
      First_Name: {
        type: Sequelize.STRING(50),
      },
      Last_Name: {
        type: Sequelize.STRING(50),
      },
      Profile_Picture: {
        type: Sequelize.STRING(255),
      },
      OTP: {
        type: Sequelize.STRING(6),
      },
      OTP_Expires_At: {
        type: Sequelize.DATE,
      },
      Password_Reset_Token: {
        type: Sequelize.STRING(255),
      },
      Password_Reset_Expires: {
        type: Sequelize.DATE,
      },
      Email_Verified_At: {
        type: Sequelize.DATE,
      },
      Phone_Verified_At: {
        type: Sequelize.DATE,
      },
      Two_Factor_Enabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      Role: {
        type: Sequelize.STRING(20),
        defaultValue: 'user',
      },
      Status: {
        type: Sequelize.STRING(20),
        defaultValue: 'pending',
      },
      Is_Locked: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      Created_At: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      Updated_At: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      Last_Login_At: {
        type: Sequelize.DATE,
      },
      Failed_Login_Attempts: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Users');
  },
};