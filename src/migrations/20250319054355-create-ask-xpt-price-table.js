'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create the ask_xpt_price table
    await queryInterface.createTable('ask_xpt_price', {
      ask_xpt_price_id: {
        type: Sequelize.STRING(20),
        primaryKey: true,
      },
      unit: {
        type: Sequelize.STRING(5),
        allowNull: false,
      },
      usd: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      sgd: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      admin_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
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
      },
    });

    // Add foreign key constraint for admin_id referencing Auto_Save_User's gsc_id
    await queryInterface.addConstraint('ask_xpt_price', {
      fields: ['admin_id'],
      type: 'foreign key',
      references: {
        table: 'auto_save_users', // Name of the referenced table
        field: 'gsc_id', // Primary key in the referenced table
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });
  },

  down: async (queryInterface, Sequelize) => {
    try {
      // Check if table exists before proceeding
      const tableExists = await queryInterface.describeTable('ask_xpt_price').catch(() => null);

      if (tableExists) {
        // Drop the ask_xau_price table
        await queryInterface.dropTable('ask_xpt_price');
      } else {
        console.warn('Table "ask_xpt_price" does not exist. Skipping...');
      }
    } catch (error) {
      console.error('Error in migration rollback:', error);
    }
  },
};
