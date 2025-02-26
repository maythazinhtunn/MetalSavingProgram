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
        Wallet_Name: 'Primary Wallet 1',
        USD: 1000.00,
        SGD: 1000.00,
        MYR: 1000.00,
        XAU: 100,
        XAG: 100,
        XPT: 100,
        Open_Date: new Date(),
        Last_Updated: new Date(),
        Update_Admin_ID: null,
        Wallet_Status: 'active',
        KYC_Status: 'verified',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        Wallet_ID: 'WAL_0000000002',
        GSC_ID: 'IND_00000000002',
        Wallet_Name: 'Primary Wallet 2',
        USD: 1000.00,
        SGD: 1000.00,
        MYR: 1000.00,
        XAU: 100,
        XAG: 100,
        XPT: 100,
        Open_Date: new Date(),
        Last_Updated: new Date(),
        Update_Admin_ID: null,
        Wallet_Status: 'active',
        KYC_Status: 'verified',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Wallets', null, {});
    return queryInterface.bulkDelete('OnBoarding_Users', null, {});
  }
};
