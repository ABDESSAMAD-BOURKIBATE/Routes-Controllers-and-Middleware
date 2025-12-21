exports.up = function up(knex) {
  return knex.schema.createTable('questions_options', (table) => {
    table.increments('id').primary();
    table.integer('question_id').unsigned().notNullable();
    table.integer('option_id').unsigned().notNullable();
    table.integer('option_index').notNullable(); // 0, 1, 2, 3 for ordering
    table.timestamps(true, true);
    
    table.foreign('question_id').references('id').inTable('questions').onDelete('CASCADE');
    table.foreign('option_id').references('id').inTable('options').onDelete('CASCADE');
    table.unique(['question_id', 'option_index']);
  });
};

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('questions_options');
};