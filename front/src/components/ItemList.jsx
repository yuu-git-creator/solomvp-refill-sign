import {
  Card,
  Text,
  Progress,
  Button,
  Group,
  Stack,
  Badge,
} from "@mantine/core";

function ItemList({
  title,
  items,
  listType,
  onPurchased,
  onAddToList,
  onOpenNext,
  onUpdateQuantity,
  onDelete,
}) {
  return (
    <section className="item-list">
      <Text fw={700} size="sm" mb="xs" c="dimmed">
        {title}
      </Text>

      {items.length === 0 ? (
        <Text c="dimmed" ta="center" py="xl" size="sm">
          対象のアイテムはありません
        </Text>
      ) : (
        <Stack gap="sm">
          {items.map((item) => {
            const maxDays = Math.max(1, item.cycle_days);
            const currentDays = Math.max(0, item.remaining_days);
            // バーの長さは「残り日数 ÷ 目安日数」の割合
            const percent = Math.min(100, (currentDays / maxDays) * 100);

            const qty = item.quantity ?? 1;
            const unit = item.unit ?? "個";

            // バッジの色とテキストを判定
            let color = "teal";
            let badgeLabel =
              item.remaining_days < 0
                ? `${Math.abs(item.remaining_days)}日 超過`
                : `あと ${item.remaining_days} 日`;

            if (listType === "shopping") {
              // 買い物リスト：日数ではなく「入っている理由」を表示
              if (qty === 0) {
                color = "red";
                badgeLabel = "在庫切れ";
              } else if (item.is_in_shopping_list) {
                color = "blue";
                badgeLabel = "手動追加";
              } else if (item.remaining_days < 0) {
                color = "red";
                badgeLabel = `${Math.abs(item.remaining_days)}日 超過`;
              } else {
                color = "red";
                badgeLabel = `期限間近 あと${item.remaining_days}日`;
              }
            } else {
              // ストック一覧：色は残り日数（絶対日数）で判定
              if (item.needs_open_next) {
                color = "orange"; // 在庫2以上 かつ 残り5日以下
                badgeLabel = "もうすぐ空！次を開けよう";
              } else if (item.remaining_days <= 5) {
                color = "red"; // 残り5日以下（買い物リスト行き）
              } else if (item.remaining_days <= 7) {
                color = "yellow"; // 残り6〜7日（もうすぐ購入）
              }
            }

            return (
              <Card key={item.id} withBorder shadow="xs" radius="md" p="md">
                {/* 1行目：商品名とバッジ */}
                <Group
                  justify="space-between"
                  mb={listType === "stock" ? "xs" : "md"}
                >
                  <Text fw={700} size="md">
                    {item.name}
                  </Text>
                  <Badge color={color} variant="light">
                    {badgeLabel}
                  </Badge>
                </Group>

                {/* 2行目：プログレスバー（ストック一覧のみ表示） */}
                {listType === "stock" && (
                  <Progress
                    value={percent}
                    color={color}
                    size="sm"
                    radius="xl"
                    mb="md"
                  />
                )}

                {/* 3行目：左に在庫数、右にアクションボタン */}
                <Group
                  justify="space-between"
                  align="center"
                  wrap="wrap"
                  gap="sm"
                >
                  {/* 左側：現在の在庫 ＋ 増減ボタン */}
                  <Group gap="xs" align="center">
                    <Text size="xs" c="dimmed">
                      在庫
                    </Text>
                    <Button
                      size="compact-sm"
                      variant="light"
                      color="gray"
                      disabled={qty <= 0}
                      onClick={() => onUpdateQuantity(item.id, qty - 1)}
                    >
                      －
                    </Button>
                    <Text fw={700} size="sm" miw={44} ta="center">
                      {qty} {unit}
                    </Text>
                    <Button
                      size="compact-sm"
                      variant="light"
                      color="teal"
                      onClick={() => onUpdateQuantity(item.id, qty + 1)}
                    >
                      ＋
                    </Button>
                  </Group>

                  {/* 右側：買ってきた！／次を開封する／リストに追加 ＋ 削除 */}
                  <Group gap="xs" justify="flex-end">
                    {listType === "shopping" ? (
                      <Button
                        size="sm"
                        color="teal"
                        onClick={() => onPurchased(item.id)}
                      >
                        買ってきた！
                      </Button>
                    ) : item.needs_open_next ? (
                      <Button
                        size="sm"
                        color="orange"
                        onClick={() => onOpenNext(item.id)}
                      >
                        次を開封する
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        color="blue"
                        onClick={() => onAddToList(item.id)}
                      >
                        リストに追加
                      </Button>
                    )}
                    <Button
                      size="sm"
                      color="red"
                      variant="subtle"
                      onClick={() => onDelete(item.id)}
                    >
                      削除
                    </Button>
                  </Group>
                </Group>
              </Card>
            );
          })}
        </Stack>
      )}
    </section>
  );
}

export default ItemList;
