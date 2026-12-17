import { useState } from "react";

function ItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [cycleDays, setCycleDays] = useState(30);
  const [lastPurchasedAt, setLastPurchasedAt] = useState("2026-12-16");

  const handleSubmit = (e) => {
    e.preventDefault();
    // 親(APP.jsx)から渡された onAdd に関数を入力データを渡す
    onAdd({
      name,
      cycle_days: Number(cycleDays),
      last_purchased_at: lastPurchasedAt,
    });
    setName("");
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h3>新しく日用品を登録</h3>
      <div className="form-group">
        <label>商品名: </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="例: シャンプー"
        />
      </div>
      <div className="form-group">
        <label>補充目安(日): </label>
        <input
          type="number"
          value={cycleDays}
          onChange={(e) => setCycleDays(e.target.value)}
          required
          min="1"
        />
      </div>
      <div className="form-group">
        <label>前回購入日: </label>
        <input
          type="date"
          value={lastPurchasedAt}
          onChange={(e) => setLastPurchasedAt(e.target.value)}
          required
        />
      </div>
      <button type="submit">登録する</button>
    </form>
  );
}

export default ItemForm;
