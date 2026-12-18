/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("items").del();
  await knex("items").insert([
    {
      name: "食器用洗剤",
      cycle_days: 30,
      last_purchased_at: "2026-11-25",
      quantity: 1,
      unit: "本",
      is_in_shopping_list: false,
    },
    {
      name: "洗濯用洗剤",
      cycle_days: 30,
      last_purchased_at: "2026-11-28",
      quantity: 1,
      unit: "本",
      is_in_shopping_list: false,
    },
    {
      name: "トイレットペーパー",
      cycle_days: 20,
      last_purchased_at: "2026-12-07",
      quantity: 1,
      unit: "パック",
      is_in_shopping_list: false,
    },
  ]);
};
