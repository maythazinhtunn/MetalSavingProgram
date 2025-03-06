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
      Unit: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      Balance: {
        type: Sequelize.DECIMAL(15, 5),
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
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Wallets');
  },
};