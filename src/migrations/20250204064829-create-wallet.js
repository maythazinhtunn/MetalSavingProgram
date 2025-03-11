'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create the wallets table
    await queryInterface.createTable('wallets', {
      wallet_id: {
        type: Sequelize.STRING(20),
        primaryKey: true,
        allowNull: false,
      },
      gsc_id: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      wallet_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      unit: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      balance: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: true,
      },
      update_admin_id: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      wallet_status: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      kyc_status: {
        type: Sequelize.STRING(20),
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

    // Add foreign key constraint for gsc_id referencing users table
    await queryInterface.addConstraint('wallets', {
      fields: ['gsc_id'],
      type: 'foreign key',
      references: {
        table: 'auto_save_users', // Name of the referenced table
        field: 'gsc_id', // Primary key in the referenced table
      },
      onUpdate: 'CASCADE', // Update the foreign key if the referenced key changes
      onDelete: 'SET NULL', // Set the foreign key to NULL if the referenced row is deleted
    });
  },

  down: async (queryInterface, Sequelize) => {
    try {
    // Check if table exists before attempting to remove constraints
      const tableExists = await queryInterface.describeTable('wallets');
      if (tableExists) {
        await queryInterface.dropTable('wallets').catch(() => {});
      }

      } catch (error) {
        console.error('Error in migration rollback:', error);
      }
  },
};