/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("items", (table) => {
    table.increments("id").primary();
    table.string("name", 100).notNullable();
    table.integer("cycle_days").notNullable();
    table.date("last_purchased_at").notNullable();
    table.boolean("is_in_shopping_list").notNullable().defaultTo(false);
    table.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTableIfExists("items").dropTableIfExists("item");
};
