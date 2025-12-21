exports.up = function up(knex) {
  return knex.schema.createTable('options', (table) => {
    table.increments('id').primary();
    table.text('option').notNullable();
    table.timestamps(true, true);
  });
};

exports.down = function down(knex) {
  return knex.schema.dropTableIfExists('options');
};