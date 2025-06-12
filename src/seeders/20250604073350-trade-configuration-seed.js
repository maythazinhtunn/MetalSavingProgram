'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert('trade_configurations', [
      { category: 'premium_price', action: 'buy',  metal: 'XAU', currency: 'USD', value: 3.0, created_at: now, updated_at: now },
      { category: 'premium_price', action: 'buy',  metal: 'XAU', currency: 'SGD', value: 4.5, created_at: now, updated_at: now },
      { category: 'premium_price', action: 'sell', metal: 'XAU', currency: 'USD', value: 2.0, created_at: now, updated_at: now },
      { category: 'premium_price', action: 'sell', metal: 'XAU', currency: 'SGD', value: 3.5, created_at: now, updated_at: now },

      { category: 'discount_price', action: 'buy',  metal: 'XAU', currency: 'USD', value: 3.0, created_at: now, updated_at: now },
      { category: 'discount_price', action: 'buy',  metal: 'XAU', currency: 'SGD', value: 4.5, created_at: now, updated_at: now },
      { category: 'discount_price', action: 'sell', metal: 'XAU', currency: 'USD', value: 2.0, created_at: now, updated_at: now },
      { category: 'discount_price', action: 'sell', metal: 'XAU', currency: 'SGD', value: 3.5, created_at: now, updated_at: now }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('trade_configurations', {
      category: {
        [Sequelize.Op.in]: ['premium_price', 'discount_price']
      },
      metal: 'xau'
    }, {});
  }
};
