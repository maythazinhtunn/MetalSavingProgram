'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('trade_configurations', {
      config_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      category: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      action: {
        type: Sequelize.STRING(10), // 'buy', 'sell'
        allowNull: false,
      },
      metal: {
        type: Sequelize.STRING(10), // 'xau', 'xag', etc.
        allowNull: false,
      },
      currency: {
        type: Sequelize.STRING(10), // 'usd', 'sgd', etc.
        allowNull: false,
      },
      value: {
        type: Sequelize.DECIMAL(15, 5),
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
        onUpdate: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Composite unique constraint
    // await queryInterface.addConstraint('trade_configurations', {
    //   fields: ['category', 'action', 'metal', 'currency'],
    //   type: 'unique',
    //   name: 'unique_trade_config_combination',
    // });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('trade_configurations');
  }
};
