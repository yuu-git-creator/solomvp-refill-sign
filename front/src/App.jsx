import { useState, useEffect } from "react";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  // 現在選択中の上部タブ
  const [activeTab, setActiveTab] = useState("shopping");
  // 下部のタブ切り替え
  const [activePage, setActivePage] = useState("home");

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
      //登録完了したらホームに戻る
      setActivePage("home");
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
  const shoppingList = items.filter((item) => item.is_shopping_target);
  const stockList = items.filter((item) => !item.is_shopping_target);

  return (
    <div className="app-container">
      <title>Refill Sign</title>
      <header className="app-header">
        <div>Refill Sign</div>
      </header>

      <main className="app-main">
        {/* ホーム画面 */}
        {activePage === "home" && (
          <>
            <div className="tab-bar">
              <button
                className={`tab-button ${activeTab === "shopping" ? "active" : ""}`}
                onClick={() => setActiveTab("shopping")}
              >
                買い物リスト ({shoppingList.length})
              </button>
              <button
                className={`tab-button ${activeTab === "stock" ? "active" : ""}`}
                onClick={() => setActiveTab("stock")}
              >
                ストック一覧 ({stockList.length})
              </button>
            </div>

            {/* 3. activeTab に応じて表示するリストを切り替え */}
            {activeTab === "shopping" ? (
              <ItemList
                title="買い物リスト（残り5日以下・追加済み）"
                items={shoppingList}
                listType="shopping"
                onPurchased={handlePurchased}
                onDelete={handleDelete}
              />
            ) : (
              <ItemList
                title="ストック一覧（余裕あり）"
                items={stockList}
                listType="stock"
                onAddToList={handleAddToList}
                onDelete={handleDelete}
              />
            )}
          </>
        )}

        {/* 追加画面（新規登録フォーム） */}
        {activePage === "add" && (
          <section className="page-section">
            <ItemForm onAdd={handleAddItem} />
          </section>
        )}

        {/* 設定画面 */}
        {activePage === "settings" && (
          <section className="page-section settings-section">
            <h2>設定</h2>
            <div className="settings-card">
              <p className="settings-label">登録アイテム数</p>
              <p className="settings-value">{items.length} 件</p>
            </div>
            <div className="settings-card">
              <p className="settings-label">自動振り分けルール</p>
              <p className="settings-desc">
                残り日数が 5日以下 または 手動で追加したアイテムが
                「買い物リスト」に表示する
              </p>
            </div>
          </section>
        )}
      </main>
      {/* 下部ナビゲーションバー */}
      <nav className="bottom-nav">
        <button
          className={`nav-button ${activePage === "home" ? "active" : ""}`}
          onClick={() => setActivePage("home")}
        >
          <span className="nav-label">ホーム</span>
        </button>
        <button
          className={`nav-button ${activePage === "add" ? "active" : ""}`}
          onClick={() => setActivePage("add")}
        >
          <span className="nav-label">追加</span>
        </button>
        <button
          className={`nav-button ${activePage === "settings" ? "active" : ""}`}
          onClick={() => setActivePage("settings")}
        >
          <span className="nav-label">設定</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
