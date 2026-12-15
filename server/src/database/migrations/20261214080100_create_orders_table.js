/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('orders', (table) => {
    table.uuid('id').primary();
    table.uuid('user_id').notNullable();
    table.string('product_name').notNullable();
    table.integer('quantity').notNullable();
    table.string('status').notNullable();
    table.date('due_date').notNullable();
    table.timestamps(true, true); // Adds created_at and updated_at

    // Define the foreign key relationship with the users table
    table
      .foreign('user_id')
      .references('id')
      .inTable('users')
      .onDelete('CASCADE') // Deletes orders if the user is deleted
      .onUpdate('CASCADE');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('orders');
};
