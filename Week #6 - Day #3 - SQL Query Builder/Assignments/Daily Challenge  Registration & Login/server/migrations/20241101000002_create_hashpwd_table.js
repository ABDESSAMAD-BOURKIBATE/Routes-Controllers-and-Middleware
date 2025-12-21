// migrations/20241101000002_create_hashpwd_table.js
exports.up = function(knex) {
  return knex.schema.createTable('hashpwd', function(table) {
    table.increments('id').primary();
    table.string('username').notNullable().unique();
    table.string('password').notNullable(); // This will store the hashed password
    table.timestamps(true, true);
    
    // Foreign key constraint to users table
    table.foreign('username').references('username').inTable('users').onDelete('CASCADE');
    
    // Index for better performance
    table.index(['username']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('hashpwd');
};