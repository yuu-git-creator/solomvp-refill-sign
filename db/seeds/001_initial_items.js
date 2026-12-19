/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // 既存のデータを削除してリセット
  await knex("items").del();

  // 初期データを挿入（2026-12-20 時点での各状態）
  await knex("items").insert([
    // --- ストック一覧（緑：余裕あり） ---
    {
      name: "シャンプー",
      cycle_days: 30,
      last_purchased_at: "2026-12-05", // 残り15日（緑）
      quantity: 1,
      unit: "本",
      is_in_shopping_list: false,
    },
    {
      name: "洗濯用洗剤",
      cycle_days: 30,
      last_purchased_at: "2026-12-01", // 残り11日（緑）
      quantity: 2,
      unit: "本",
      is_in_shopping_list: false,
    },
    {
      name: "ハンドソープ",
      cycle_days: 45,
      last_purchased_at: "2026-12-10", // 残り35日（緑）
      quantity: 1,
      unit: "本",
      is_in_shopping_list: false,
    },
    {
      name: "歯磨き粉",
      cycle_days: 40,
      last_purchased_at: "2026-11-28", // 残り18日（緑）
      quantity: 2,
      unit: "本",
      is_in_shopping_list: false,
    },
    // --- ストック一覧（黄：もうすぐ購入） ---
    {
      name: "食器用洗剤",
      cycle_days: 30,
      last_purchased_at: "2026-11-27", // 残り7日（黄）
      quantity: 1,
      unit: "本",
      is_in_shopping_list: false,
    },
    // --- ストック一覧（オレンジ：次の1本を開ける） ---
    {
      name: "ボディソープ",
      cycle_days: 30,
      last_purchased_at: "2026-11-22", // 残り2日だが在庫2本 → 次の1本を開ける
      quantity: 2,
      unit: "本",
      is_in_shopping_list: false,
    },
    // --- 買い物リスト（赤：残り5日以下・期限超過・在庫0・手動追加） ---
    {
      name: "トイレットペーパー",
      cycle_days: 14,
      last_purchased_at: "2026-12-08", // 残り2日（赤）
      quantity: 1,
      unit: "パック",
      is_in_shopping_list: false,
    },
    {
      name: "キッチンペーパー",
      cycle_days: 20,
      last_purchased_at: "2026-11-28", // 2日超過（赤）
      quantity: 1,
      unit: "パック",
      is_in_shopping_list: false,
    },
    {
      name: "ゴミ袋（45L）",
      cycle_days: 30,
      last_purchased_at: "2026-12-15", // 在庫0のため買い物リスト
      quantity: 0,
      unit: "枚",
      is_in_shopping_list: false,
    },
    {
      name: "ラップ",
      cycle_days: 60,
      last_purchased_at: "2026-12-10", // 手動で買い物リストに追加済み
      quantity: 1,
      unit: "本",
      is_in_shopping_list: true,
    },
  ]);
};
