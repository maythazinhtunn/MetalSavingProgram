'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create the storage_fee_configuration table
    await queryInterface.createTable('storage_fee_configuration', {
      wallet_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
        primaryKey: true,
      },
      source_wallet_id: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      fees_collected_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      total_fees_due: {
        type: Sequelize.DECIMAL(15, 12),
        allowNull: true,
        defaultValue: 0.0,
      },
      rate: {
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
      storage_cache: {
        type: Sequelize.JSON,
        allowNull: true,
        defaultValue: [],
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

    // Add foreign key constraint for wallet_id referencing wallets table
    await queryInterface.addConstraint('storage_fee_configuration', {
      fields: ['wallet_id'],
      type: 'foreign key',
      references: {
        table: 'wallets', // Name of the referenced table
        field: 'wallet_id', // Primary key in the referenced table
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    // Add foreign key constraint for source_wallet_id referencing wallets table
    // await queryInterface.addConstraint('storage_fee_configuration', {
    //   fields: ['source_wallet_id'],
    //   type: 'foreign key',
    //   name: 'fk_storage_fee_source_wallets',
    //   references: {
    //     table: 'wallets', // Name of the referenced table
    //     field: 'wallet_id', // Primary key in the referenced table
    //   },
    //   onUpdate: 'CASCADE',
    //   onDelete: 'CASCADE',
    // });
  },

  down: async (queryInterface, Sequelize) => {
    try {
      // Check if table exists before proceeding
      const tableExists = await queryInterface.describeTable('storage_fee_configuration').catch(() => null);

      if (tableExists) {

        // Drop the storage_fee_configuration table
        await queryInterface.dropTable('storage_fee_configuration');
      } else {
        console.warn('Table "storage_fee_configuration" does not exist. Skipping...');
      }
    } catch (error) {
      console.error('Error in migration rollback:', error);
    }
  },
};