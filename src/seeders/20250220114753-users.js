'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash('password123', saltRounds);
    
    await queryInterface.bulkInsert('auto_save_users', [
      {
        gsc_id: 'IND_00000000001',
        username: 'GSC Admin 001',
        email: 'may1337404@gmail.com',
        password: hashedPassword,
        phone_number: '1234567890',
        first_name: 'GSC',
        last_name: 'Admin',
        profile_picture: null,
        otp: null,
        otp_expires_at: null,
        password_reset_token: null,
        password_reset_expires: null,
        email_verified_at: new Date(),
        phone_verified_at: null,
        two_factor_enabled: false,
        role: 'superadmin',
        status: 'active',
        is_locked: false,
        last_login_at: new Date(),
        failed_login_attempts: 0,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // {
      //   gsc_id: 'IND_00000000002',
      //   username: 'GSC Admin 002',
      //   email: 'gsc@example.com',
      //   password: hashedPassword,
      //   phone_number: '0987654321',
      //   first_name: 'GSC',
      //   last_name: 'Admin',
      //   profile_picture: null,
      //   otp: null,
      //   otp_expires_at: null,
      //   password_reset_token: null,
      //   password_reset_expires: null,
      //   email_verified_at: new Date(),
      //   phone_verified_at: null,
      //   two_factor_enabled: false,
      //   role: 'admin',
      //   status: 'active',
      //   is_locked: false,
      //   last_login_at: new Date(),
      //   failed_login_attempts: 0,
      //   created_at: new Date(),
      //   updated_at: new Date(),
      // }
    ]);
    
    
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('auto_save_users', null, {});
  }
};
