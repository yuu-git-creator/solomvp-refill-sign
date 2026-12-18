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
  onDelete,
}) {
  return (
    <section className="item-list">
      <Text fw={700} size="md" mb="sm" c="dimmed">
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
            const percent = Math.min(100, (currentDays / maxDays) * 100);

            // Mantine の標準カラー名で色分け
            let color = "teal";
            if (item.remaining_days <= 5) {
              color = "red";
            } else if (percent <= 50) {
              color = "yellow";
            }

            return (
              <Card key={item.id} withBorder shadow="sm" radius="md" p="md">
                <Group justify="space-between" mb="xs">
                  <Text fw={700} size="md">
                    {item.name}
                  </Text>
                  <Badge color={color} variant="light">
                    {item.remaining_days < 0
                      ? `${Math.abs(item.remaining_days)}日 超過`
                      : `あと ${item.remaining_days} 日`}
                  </Badge>
                </Group>

                <Progress
                  value={percent}
                  color={color}
                  size="md"
                  radius="xl"
                  mb="md"
                />

                <Group gap="xs">
                  {listType === "shopping" ? (
                    <Button
                      color="teal"
                      style={{ flex: 1 }}
                      onClick={() => onPurchased(item.id)}
                    >
                      買ってきた！
                    </Button>
                  ) : (
                    <Button
                      color="blue"
                      style={{ flex: 1 }}
                      onClick={() => onAddToList(item.id)}
                    >
                      リストに追加
                    </Button>
                  )}
                  <Button
                    color="red"
                    variant="subtle"
                    onClick={() => onDelete(item.id)}
                  >
                    削除
                  </Button>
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
