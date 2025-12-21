// config/database.js
const knex = require('knex');
const knexfile = require('../knexfile');

// Determine environment
const environment = process.env.NODE_ENV || 'development';
const config = knexfile[environment];

// Initialize Knex instance
const db = knex(config);

module.exports = db;