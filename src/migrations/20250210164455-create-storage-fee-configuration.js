'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Storage_Fee_Configuration', {
      Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'Wallets',
          key: 'Wallet_ID',
        },
      },
      Unit: {
        type: Sequelize.STRING(10),
        allowNull: false,
        primaryKey: true,
      },
      Source_Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      Source_Unit: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      Rate: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
        validate: {
          isLessThanOne(value) {
            if (value >= 1) {
              throw new Error('Rate must be less than 1.');
            }
          },
        },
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
    await queryInterface.dropTable('Storage_Fee_Configuration');
  },
};