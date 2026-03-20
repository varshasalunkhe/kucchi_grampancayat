const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL || 'postgres://postgres:root@localhost:5432/grampanchayat', {
  dialect: 'postgres',
  logging: false,
});

module.exports = sequelize;
