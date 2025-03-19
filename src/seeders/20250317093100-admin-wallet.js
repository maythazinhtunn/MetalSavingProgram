'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('wallets', [
      {
        wallet_id: 'WAL_0000000001',
        gsc_id: 'IND_00000000001',
        wallet_name: 'USD_Wallet',
        unit: 'USD',
        balance: '10000',
        wallet_status: 'active',
        kyc_status: 'verified',
      },
      {
        wallet_id: 'WAL_0000000002',
        gsc_id: 'IND_00000000001',
        wallet_name: 'SGD_Wallet',
        unit: 'SGD',
        balance: '10000',
        wallet_status: 'active',
        kyc_status: 'verified',
      },
      {
        wallet_id: 'WAL_0000000003',
        gsc_id: 'IND_00000000001',
        wallet_name: 'MYR_Wallet',
        unit: 'MYR',
        balance: '10000',
        wallet_status: 'active',
        kyc_status: 'verified',
      },
      {
        wallet_id: 'WAL_0000000004',
        gsc_id: 'IND_00000000001',
        wallet_name: 'XAU_Wallet',
        unit: 'XAU',
        balance: '10000',
        wallet_status: 'active',
        kyc_status: 'verified',
      },
      {
        wallet_id: 'WAL_0000000005',
        gsc_id: 'IND_00000000001',
        wallet_name: 'XAG_Wallet',
        unit: 'XAG',
        balance: '10000',
        wallet_status: 'active',
        kyc_status: 'verified',
      },
      {
        wallet_id: 'WAL_0000000006',
        gsc_id: 'IND_00000000001',
        wallet_name: 'XPT_Wallet',
        unit: 'XPT',
        balance: '10000',
        wallet_status: 'active',
        kyc_status: 'verified',
      },
      // {
      //   wallet_id: 'WAL_0000000007',
      //   gsc_id: 'IND_00000000002',
      //   wallet_name: 'USD_Wallet',
      //   unit: 'USD',
      //   balance: '10000',
      //   wallet_status: 'active',
      //   kyc_status: 'verified',
      // },
      // {
      //   wallet_id: 'WAL_0000000008',
      //   gsc_id: 'IND_00000000002',
      //   wallet_name: 'SGD_Wallet',
      //   unit: 'SGD',
      //   balance: '10000',
      //   wallet_status: 'active',
      //   kyc_status: 'verified',
      // },
      // {
      //   wallet_id: 'WAL_0000000009',
      //   gsc_id: 'IND_00000000002',
      //   wallet_name: 'MYR_Wallet',
      //   unit: 'MYR',
      //   balance: '10000',
      //   wallet_status: 'active',
      //   kyc_status: 'verified',
      // },
      // {
      //   wallet_id: 'WAL_0000000010',
      //   gsc_id: 'IND_00000000002',
      //   wallet_name: 'XAU_Wallet',
      //   unit: 'XAG',
      //   balance: '10000',
      //   wallet_status: 'active',
      //   kyc_status: 'verified',
      // },
      // {
      //   wallet_id: 'WAL_0000000011',
      //   gsc_id: 'IND_00000000002',
      //   wallet_name: 'XAG_wallet',
      //   unit: 'XAU',
      //   balance: '10000',
      //   wallet_status: 'active',
      //   kyc_status: 'verified',
      // },
      // {
      //   wallet_id: 'WAL_0000000012',
      //   gsc_id: 'IND_00000000002',
      //   wallet_name: 'XPT_Wallet',
      //   unit: 'XPT',
      //   balance: '10000',
      //   wallet_status: 'active',
      //   kyc_status: 'verified',
      // },
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('wallets', null, {});
  }
};
