"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Transactions", {
      Transaction_ID: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal("gen_random_uuid()"),
        allowNull: false,
        primaryKey: true,
      },
      Trade_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      Timestamp: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      User_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      DR_CR: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      Unit: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      Amount: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      Ref: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addConstraint("Transactions", {
      fields: ["Wallet_ID"],
      type: "foreign key",
      name: "fk_transactions_wallets",
      references: {
        table: "Wallets",
        field: "Wallet_ID",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Transactions");
  },
};
