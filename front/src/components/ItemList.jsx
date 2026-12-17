function ItemList({
  title,
  items,
  listType,
  onPurchased,
  onAddToList,
  onDelete,
}) {
  return (
    <section className="item-list">
      <h2>{title}</h2>
      {items.length === 0 ? (
        <p className="empty-message">対象のアイテムはありません</p>
      ) : (
        <ul>
          {items.map((item) => {
            // ゲージ用の最大値と現在値（マイナス防止）
            const maxDays = Math.max(1, item.cycle_days);
            const currentDays = Math.max(0, item.remaining_days);

            // 残り日数に応じた色分け用クラス
            let statusClass = "status-ok";
            if (item.remaining_days <= 5) {
              statusClass = "status-urgent";
            } else if (currentDays / maxDays <= 0.5) {
              statusClass = "status-warning";
            }

            return (
              <li key={item.id} className="item-card">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-days">
                    {item.remaining_days < 0
                      ? `（${Math.abs(item.remaining_days)}日 超過）`
                      : `（あと ${item.remaining_days} 日）`}
                  </span>
                </div>

                {/*プログレスバー*/}
                <div className="item-gauge">
                  <progress
                    className={`gauge-bar ${statusClass}`}
                    value={currentDays}
                    max={maxDays}
                  />
                </div>

                <div className="item-actions">
                  {listType === "shopping" ? (
                    <button
                      className="btn-purchased"
                      onClick={() => onPurchased(item.id)}
                    >
                      買ってきた！
                    </button>
                  ) : (
                    <button
                      className="btn-add-list"
                      onClick={() => onAddToList(item.id)}
                    >
                      リストに追加
                    </button>
                  )}
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(item.id)}
                  >
                    削除
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default ItemList;
