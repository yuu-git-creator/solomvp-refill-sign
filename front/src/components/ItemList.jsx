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
          {items.map((item) => (
            <li key={item.id} className="item-card">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-days">
                  （あと {item.remaining_days} 日）
                </span>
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
          ))}
        </ul>
      )}
    </section>
  );
}

export default ItemList;
