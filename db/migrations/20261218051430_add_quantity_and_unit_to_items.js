/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.alterTable("items", (table) => {
    table.integer("quantity").notNullable().defaultTo(1);
    table.string("unit").notNullable().defaultTo("個");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.alterTable("items", (table) => {
    table.dropColumn("quantity");
    table.dropColumn("unit");
  });
};
