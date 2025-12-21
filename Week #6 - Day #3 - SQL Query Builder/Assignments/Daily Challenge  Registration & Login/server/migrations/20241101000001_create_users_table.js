// migrations/20241101000001_create_users_table.js
exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.increments('id').primary();
    table.string('email').notNullable().unique();
    table.string('username').notNullable().unique();
    table.string('first_name').notNullable();
    table.string('last_name').notNullable();
    table.timestamps(true, true); // creates created_at and updated_at columns
    
    // Indexes for better performance
    table.index(['email']);
    table.index(['username']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('users');
};