'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create the transactions table
    await queryInterface.createTable('transactions', {
      transaction_id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      trade_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      timestamp: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      gsc_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      wallet_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      dr_cr: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      amount: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      ref: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        onUpdate: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Add foreign key constraint for user_id referencing users table
    await queryInterface.addConstraint('transactions', {
      fields: ['gsc_id'],
      type: 'foreign key',
      references: {
        table: 'auto_save_users', // Name of the referenced table
        field: 'gsc_id', // Primary key in the referenced table
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    // Add foreign key constraint for wallet_id referencing wallets table
    await queryInterface.addConstraint('transactions', {
      fields: ['wallet_id'],
      type: 'foreign key',
      references: {
        table: 'wallets', // Name of the referenced table
        field: 'wallet_id', // Primary key in the referenced table
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  down: async (queryInterface, Sequelize) => {
    try {
      // Check if table exists before proceeding
      const tableExists = await queryInterface.describeTable('transactions').catch(() => null);
      
      if (tableExists) {
        // Drop the transactions table
        await queryInterface.dropTable('transactions');
      } else {
        console.warn('Table "transactions" does not exist. Skipping...');
      }
    } catch (error) {
      console.error('Error in migration rollback:', error);
    }
  },
};