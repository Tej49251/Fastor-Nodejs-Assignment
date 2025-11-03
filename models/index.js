// Sequelize initialization and associations
// models/index.js
const { Sequelize } = require('sequelize');
const config = require('../config/config').development;

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  dialect: config.dialect,
  logging: config.logging,
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.Employee = require('./employee')(sequelize);
db.Enquiry = require('./enquiry')(sequelize);

// Define associations
// An Employee can have many Enquiries (claimed leads)
db.Employee.hasMany(db.Enquiry, {
  foreignKey: 'counselorId', // The foreign key in the Enquiry table
  as: 'claimedLeads'
});

// An Enquiry belongs to an Employee (counselorId is the FK)
db.Enquiry.belongsTo(db.Employee, {
  foreignKey: 'counselorId',
  as: 'counselor'
});

module.exports = db;