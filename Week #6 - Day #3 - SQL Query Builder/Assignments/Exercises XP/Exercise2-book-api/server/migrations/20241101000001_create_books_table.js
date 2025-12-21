/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('books', function (table) {
    table.increments('id').primary();
    table.string('title', 255).notNullable();
    table.string('author', 150).notNullable();
    table.integer('publishedYear').notNullable();
    table.string('genre', 100).defaultTo('Fiction');
    table.text('description');
    table.decimal('price', 10, 2).defaultTo(0.00);
    table.integer('pages').defaultTo(0);
    table.string('isbn', 20).unique();
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Indexes for better performance
    table.index('title');
    table.index('author');
    table.index('publishedYear');
    table.index('genre');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('books');
};