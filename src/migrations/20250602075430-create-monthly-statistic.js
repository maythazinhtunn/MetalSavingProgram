'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('monthly_statistics', {
      monthly_statistic_id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
        primaryKey: true,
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
      unit: {
        type: Sequelize.STRING(50),
        allowNull: false,
        comment: 'Unit of the transaction (e.g., USD, SGD, MYR, XAU, XAG)',
      },
      transaction_type_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Reference to the transaction type',
      },
      amount: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
        defaultValue: 0,
        comment: 'balance',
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

    // Foreign keys
    await queryInterface.addConstraint('monthly_statistics', {
      fields: ['gsc_id'],
      type: 'foreign key',
      references: {
        table: 'auto_save_users',
        field: 'gsc_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    await queryInterface.addConstraint('monthly_statistics', {
      fields: ['wallet_id'],
      type: 'foreign key',
      references: {
        table: 'wallets',
        field: 'wallet_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    await queryInterface.addConstraint('monthly_statistics', {
      fields: ['transaction_type_id'],
      type: 'foreign key',
      references: {
        table: 'transaction_types',
        field: 'transaction_type_id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    });

    // Indexes
    await queryInterface.addIndex('monthly_statistics', ['gsc_id'], { name: 'idx_gsc_id' });
    await queryInterface.addIndex('monthly_statistics', ['wallet_id'], { name: 'idx_wallet_id' });
    await queryInterface.addIndex('monthly_statistics', ['transaction_type_id'], { name: 'idx_transaction_type_id' });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('monthly_statistics');
  },
};
