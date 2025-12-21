exports.up = function up(knex) {
  return knex.schema.createTable('questions', (table) => {
    table.increments('id').primary();
    table.text('question').notNullable();
    table.integer('correctAnswer').notNullable(); // Index of correct option (0-based)
    table.timestamps(true, true);
  });
};

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('questions');
};