'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create the autosave_configurations_plan_mode table
    await queryInterface.createTable('autosave_configurations_plan_mode', {
      plan_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
        primaryKey: true,
      },
      plan_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      source_wallet_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      source_amount: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      destination_wallet_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      start_date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      end_date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      frequency: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      remaining_frequency: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      total_collect: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('active', 'suspended', 'stopped', 'completed'),
        allowNull: false,
        defaultValue: 'active',
      },
      gsc_id: {
        type: Sequelize.STRING(50),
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

    // Add foreign key constraint for source_wallet_id referencing wallets table
    await queryInterface.addConstraint('autosave_configurations_plan_mode', {
      fields: ['source_wallet_id'],
      type: 'foreign key',
      references: {
        table: 'wallets', 
        field: 'wallet_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    // Add foreign key constraint for destination_wallet_id referencing wallets table
    await queryInterface.addConstraint('autosave_configurations_plan_mode', {
      fields: ['destination_wallet_id'],
      type: 'foreign key',
      references: {
        table: 'wallets', 
        field: 'wallet_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    // Add foreign key constraint for gsc_id referencing users table
    await queryInterface.addConstraint('autosave_configurations_plan_mode', {
      fields: ['gsc_id'],
      type: 'foreign key',
      references: {
        table: 'auto_save_users', 
        field: 'gsc_id',
      },
      onUpdate: 'CASCADE', 
      onDelete: 'SET NULL',
    });
  },

  down: async (queryInterface, Sequelize) => {
  try {
    // Check if table exists before attempting to remove constraints
    const tableExists = await queryInterface.describeTable('autosave_configurations_plan_mode');
    if (tableExists) {
    // Drop table if it exists
    await queryInterface.dropTable('autosave_configurations_plan_mode').catch(() => {});
    }
    

  } catch (error) {
    console.error('Error in migration rollback:', error);
  }
  },
};