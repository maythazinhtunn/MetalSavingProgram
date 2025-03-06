'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash('Password123!', saltRounds);
    
    await queryInterface.bulkInsert('OnBoarding_Users', [
      {
        GSC_ID: 'IND_00000000001',
        Username: 'GSC Admin 001',
        Email: 'm2k1661994@gmail.com',
        Password: hashedPassword,
        Phone_Number: '1234567890',
        First_Name: 'GSC',
        Last_Name: 'Admin',
        Profile_Picture: null,
        OTP: null,
        OTP_Expires_At: null,
        Password_Reset_Token: null,
        Password_Reset_Expires: null,
        Email_Verified_At: new Date(),
        Phone_Verified_At: null,
        Two_Factor_Enabled: false,
        Role: 'admin',
        Status: 'active',
        Is_Locked: false,
        Last_Login_At: new Date(),
        Failed_Login_Attempts: 0,
        Created_At: new Date(),
        Updated_At: new Date(),
      },
      {
        GSC_ID: 'IND_00000000002',
        Username: 'GSC Admin 002',
        Email: 'gsc@example.com',
        Password: hashedPassword,
        Phone_Number: '0987654321',
        First_Name: 'GSC',
        Last_Name: 'Admin',
        Profile_Picture: null,
        OTP: null,
        OTP_Expires_At: null,
        Password_Reset_Token: null,
        Password_Reset_Expires: null,
        Email_Verified_At: new Date(),
        Phone_Verified_At: null,
        Two_Factor_Enabled: false,
        Role: 'admin',
        Status: 'active',
        Is_Locked: false,
        Last_Login_At: new Date(),
        Failed_Login_Attempts: 0,
        Created_At: new Date(),
        Updated_At: new Date(),
      }
    ]);
    
    return queryInterface.bulkInsert('Wallets', [
      {
        Wallet_ID: 'WAL_0000000001',
        GSC_ID: 'IND_00000000001',
        Wallet_Name: 'Gold Wallet',
        Unit: 'XAU',
        Balance: '100',
        Wallet_Status: 'active',
        KYC_Status: 'verified',
      },
      {
        Wallet_ID: 'WAL_0000000002',
        GSC_ID: 'IND_00000000001',
        Wallet_Name: 'Silver Wallet',
        Unit: 'XAG',
        Balance: '100',
        Wallet_Status: 'active',
        KYC_Status: 'verified',
      },
      {
        Wallet_ID: 'WAL_0000000003',
        GSC_ID: 'IND_00000000001',
        Wallet_Name: 'Platinum Wallet',
        Unit: 'XPT',
        Balance: '100',
        Wallet_Status: 'active',
        KYC_Status: 'verified',
      },
      {
        Wallet_ID: 'WAL_0000000004',
        GSC_ID: 'IND_00000000002',
        Wallet_Name: 'Gold wallet',
        Unit: 'XAU',
        Balance: '100',
        Wallet_Status: 'active',
        KYC_Status: 'verified',
      },
      {
        Wallet_ID: 'WAL_0000000005',
        GSC_ID: 'IND_00000000002',
        Wallet_Name: 'Silver wallet',
        Unit: 'XAG',
        Balance: '100',
        Wallet_Status: 'active',
        KYC_Status: 'verified',
      },
      {
        Wallet_ID: 'WAL_0000000006',
        GSC_ID: 'IND_00000000002',
        Wallet_Name: 'Platinum Wallet',
        Unit: 'XPT',
        Balance: '100',
        Wallet_Status: 'active',
        KYC_Status: 'verified',
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Wallets', null, {});
    return queryInterface.bulkDelete('OnBoarding_Users', null, {});
  }
};
