'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create the transaction_types table
    await queryInterface.createTable('transaction_types', {
      transaction_type_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      type_code: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true,
        comment: 'Unique code for transaction type (e.g., DEPOSIT, WITHDRAWAL, TRANSFER)',
      },
      type_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        comment: 'Human-readable name for the transaction type',
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: 'Detailed description of the transaction type',
      },
      category: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: 'Category grouping for transaction types (e.g., SAVINGS, INVESTMENT)',
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        onUpdate: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    try {
      const tableExists = await queryInterface.describeTable('transaction_types');
      if (tableExists) {
        await queryInterface.dropTable('transaction_types').catch(() => {});
      }
    } catch (error) {
      console.error('Error in migration rollback:', error);
    }
  },
};
