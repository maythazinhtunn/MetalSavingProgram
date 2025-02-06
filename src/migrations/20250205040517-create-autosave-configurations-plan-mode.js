"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Autosave_Configurations_Plan_Mode", {
      Plan_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
        primaryKey: true,
      },
      Plan_Name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      Source_Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      Source_Unit: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      Source_Amount: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
      },
      Destination_Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      Target_Unit: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      Start_Date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      End_Date: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      Frequency: {
        type: Sequelize.INTEGER,
        allowNull: false,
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

    await queryInterface.addConstraint("Autosave_Configurations_Plan_Mode", {
      fields: ["Source_Wallet_ID"],
      type: "foreign key",
      name: "fk_autosave_plan_source_wallet",
      references: {
        table: "Wallets",
        field: "Wallet_ID",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });

    await queryInterface.addConstraint("Autosave_Configurations_Plan_Mode", {
      fields: ["Destination_Wallet_ID"],
      type: "foreign key",
      name: "fk_autosave_plan_destination_wallet",
      references: {
        table: "Wallets",
        field: "Wallet_ID",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Autosave_Configurations_Plan_Mode");
  },
};
"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Storage_Fee_Configuration", {
      Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: false,
        primaryKey: true,
      },
      Unit: {
        type: Sequelize.STRING(10),
        allowNull: false,
        primaryKey: true,
      },
      Source_Wallet_ID: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      Source_Unit: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },
      Rate: {
        type: Sequelize.DECIMAL(15, 5),
        allowNull: false,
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

    await queryInterface.addConstraint("Storage_Fee_Configuration", {
      fields: ["Wallet_ID"],
      type: "foreign key",
      name: "fk_storage_fee_wallet",
      references: {
        table: "Wallets",
        field: "Wallet_ID",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Storage_Fee_Configuration");
  },
};
