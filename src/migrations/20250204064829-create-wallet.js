'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Wallets', {
      Wallet_ID: {
        type: Sequelize.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      GSC_ID: {
        type: Sequelize.STRING(50),
        allowNull: true,
        references: {
          model: 'OnBoarding_Users',
          key: 'GSC_ID', 
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      Wallet_Name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      USD: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      SGD: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      MYR: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      XAU: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      XAG: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      XPT: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      Open_Date: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      Last_Updated: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      Update_Admin_ID: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      Wallet_Status: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      KYC_Status: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Wallets');
  },
};