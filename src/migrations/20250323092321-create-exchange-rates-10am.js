'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('exchange_rates_10am', {
      exchange_rate_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      asset_from: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      asset_to: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      bid_price: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      ask_price: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      metal_unit: {
        type: Sequelize.STRING(10),
        allowNull: true, // Some records have NULL values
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

    // Add foreign key constraint for admin_id
    await queryInterface.addConstraint('exchange_rates_10am', {
      fields: ['admin_id'],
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
    await queryInterface.dropTable('exchange_rates_10am');
  },
};
