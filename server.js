require("dotenv").config();
const path = require("path");
const express = require("express");
const db = require("./db/knex");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

// 残りの日数と「買い物リスト対象か」を計算する関数
function formatItem(item) {
  // 今日と前回購入日の「時刻」をリセットする
  const today = new Date();
  today.setHours(0, 0, 0, 0); //時・分・秒・ミリ秒をすべて 0（午前0時00分）にする
  const lastPurchased = new Date(item.last_purchased_at);
  lastPurchased.setHours(0, 0, 0, 0); //時・分・秒・ミリ秒をすべて 0（午前0時00分）にする

  // 次の補充予定日（nextDate）を計算する
  const nextDate = new Date(lastPurchased);
  nextDate.setDate(nextDate.getDate() + Number(item.cycle_days));

  // 予定日と今日の差を「日数」に変換する
  // .getTime()は日付を「1970年1月1日からの経過ミリ秒」に変換して引き算する
  const diffTime = nextDate.getTime() - today.getTime();
  const remaining_days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return {
    //...item（スプレッド構文）は id や name など、元の item の中身をすべてそのまま展開
    ...item,
    remaining_days,
    //どちらかを満たせば true
    is_shopping_target:
      Boolean(item.is_in_shopping_list) || remaining_days <= 5,
  };
}

// 全アイテム取得（GET）
app.get("/api/items", async (req, res) => {
  try {
    // itemsテーブルの全カラム（*）をidの昇順（小さい順）で取得する
    const items = await db("items").select("*").orderBy("id", "asc");
    // 各アイテムに formatItem（残り日数などの計算）を適用した新しい配列をJSONでフロントエンドへ返す
    res.json(items.map(formatItem));
  } catch (err) {
    console.error(err);
    //サーバーエラーstatus(500)とエラーメッセージを返す
    res.status(500).json({ error: "データの取得に失敗しました" });
  }
});

// 新規登録 (POST)
app.post("/api/items", async (req, res) => {
  try {
    // リクエストボディ（送信されたJSON）から各項目を取り出す
    const { name, cycle_days, last_purchased_at, quantity, unit } = req.body;
    // 3つの必須項目のうち、どれか1つでも空・未入力・未定義の場合の確認
    if (!name || !cycle_days || !last_purchased_at) {
      return res.status(400).json({ error: "必須項目が不足しています" });
    }

    const [created] = await db("items")
      .insert({
        name,
        cycle_days,
        last_purchased_at,
        quantity: quantity !== undefined ? Math.max(0, Number(quantity)) : 1,
        unit: unit || "個",
      })
      .returning("*");

    res.status(201).json(formatItem(created));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "登録に失敗しました" });
  }
});

// ストック一覧から買い物リストへ手動追加 (PATCH)
app.patch("/api/items/:id/add-to-list", async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await db("items")
      .where({ id })
      .update({ is_in_shopping_list: true, updated_at: db.fn.now() })
      .returning("*");

    if (!updated)
      return res.status(404).json({ error: "対象が見つかりません" });
    res.status(200).json(formatItem(updated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "更新に失敗しました" });
  }
});

// 「買ってきた！」押下時のリセット処理 (PATCH)
app.patch("/api/items/:id/purchased", async (req, res) => {
  try {
    // URLパラメータから対象アイテムのidを取り出す
    const { id } = req.params;
    // 現在日時
    const now = new Date();
    // now.getMonth()は 0〜11 の整数（1月が 0、12月が 11）を返す仕様になっている為＋１して整数を文字に変換し
    // .padStart(2, "0")で2桁にして"YYYY-MM-DD" 形式の日付文字列を作る
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const [updated] = await db("items")
      // idが一致するレコードを指定する
      .where({ id })
      // 前回購入日を今日の日付に更新し、手動買い物フラグをfalseに戻し、更新日時を現在時刻にする
      .update({
        last_purchased_at: todayStr,
        is_in_shopping_list: false,
        updated_at: db.fn.now(),
      })
      // 更新後にすべてを返してもらう
      .returning("*");
    if (!updated)
      return res.status(404).json({ error: "対象が見つかりません" });
    res.status(200).json(formatItem(updated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "リセットに失敗しました" });
  }
});

// 在庫数を更新する (PATCH)
app.patch("/api/items/:id/quantity", async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const nextQuantity = Math.max(0, Number(quantity));

    const [updated] = await db("items")
      .where({ id })
      .update({
        quantity: nextQuantity,
        updated_at: db.fn.now(),
      })
      .returning("*");

    if (!updated) {
      return res.status(404).json({ error: "対象が見つかりません" });
    }
    res.status(200).json(formatItem(updated));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "在庫数の更新に失敗しました" });
  }
});

// アイテム削除 (DELETE)
app.delete("/api/items/:id", async (req, res) => {
  try {
    // URLパラメータから削除対象のidを取り出す
    const { id } = req.params;
    // itemsテーブルからidが一致するレコードを削除する
    const deletedCount = await db("items").where({ id }).del();
    // 削除するidが存在しなかったらstatus(404)とエラー
    if (!deletedCount)
      return res.status(404).json({ error: "対象が見つかりません" });
    // 削除成功時status(200)とmessageを返す
    res.status(200).json({ message: "削除しました" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "削除に失敗しました" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
