const { DataTypes } = require('sequelize');
const sequelize = require('../db/config');
const Citizen = require('./Citizen');

const Tax = sequelize.define('Tax', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  taxType: {
    type: DataTypes.ENUM('PROPERTY', 'WATER'),
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('PENDING', 'PAID', 'OVERDUE'),
    defaultValue: 'PENDING'
  },
  paymentId: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, { timestamps: true });

// Relationships
Tax.belongsTo(Citizen);
Citizen.hasMany(Tax);

module.exports = Tax;
