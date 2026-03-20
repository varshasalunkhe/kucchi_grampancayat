const { DataTypes } = require('sequelize');
const sequelize = require('../db/config');
const Citizen = require('./Citizen');

const Complaint = sequelize.define('Complaint', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING, /* Water, Roads, Electricity, etc */
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'),
    defaultValue: 'OPEN'
  },
  resolution: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, { timestamps: true });

// Relationships
Complaint.belongsTo(Citizen);
Citizen.hasMany(Complaint);

module.exports = Complaint;
