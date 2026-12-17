import { useState, useEffect } from "react";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);

  // 画面表示時に一覧を取得 (GET)
  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("取得エラー:", err));
  }, []);

  // 新規登録処理 (POST)
  const handleAddItem = async (newItem) => {
    const res = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    });

    if (res.ok) {
      const created = await res.json();
      setItems([...items, created]);
    }
  };
  // 買ってきた！ (PATCH)
  const handlePurchased = async (id) => {
    const res = await fetch(`/api/items/${id}/purchased`, {
      method: "PATCH",
    });

    if (res.ok) {
      const updated = await res.json();
      setItems(items.map((item) => (item.id === id ? updated : item)));
    }
  };

  // 買い物リストへ手動追加 (PATCH)
  const handleAddToList = async (id) => {
    const res = await fetch(`/api/items/${id}/add-to-list`, {
      method: "PATCH",
    });

    if (res.ok) {
      const updated = await res.json();
      setItems(items.map((item) => (item.id === id ? updated : item)));
    }
  };
  // 削除 (DELETE)
  const handleDelete = async (id) => {
    const res = await fetch(`/api/items/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  // is_shopping_target で2つの配列に振り分け
  // itemsの中から、買い物対象（is_shopping_targetがtrue）のアイテムだけを絞り込む
  const shoppingList = items.filter((item) => item.is_shopping_target);
  // itemsの中から、買い物対象外（is_shopping_targetがfalse）のアイテムだけを絞り込む
  const stockList = items.filter((item) => !item.is_shopping_target);

  return (
    <div className="app-container">
      <h1>Refill Sign -ﾘﾌｨﾙ･ｻｲﾝ-</h1>

      <ItemForm onAdd={handleAddItem} />

      <ItemList
        title="買い物リスト（残り5日以下・追加済み）"
        items={shoppingList}
        listType="shopping"
        onPurchased={handlePurchased}
        onDelete={handleDelete}
      />
      <ItemList
        title="ストック一覧（余裕あり）"
        items={stockList}
        listType="stock"
        onAddToList={handleAddToList}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
