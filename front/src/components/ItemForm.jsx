import { useState } from "react";
import {
  Card,
  TextInput,
  NumberInput,
  Button,
  Stack,
  Title,
  Group,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { notifications } from "@mantine/notifications";
import dayjs from "dayjs";
import "dayjs/locale/ja";

function ItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [cycleDays, setCycleDays] = useState(30);
  const [lastPurchasedAt, setLastPurchasedAt] = useState(new Date());
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState("個");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      name,
      cycle_days: Number(cycleDays),
      last_purchased_at: dayjs(lastPurchasedAt).format("YYYY-MM-DD"),
      quantity: Number(quantity),
      unit: unit || "個",
    });

    // トースト通知を表示
    notifications.show({
      title: "登録完了",
      message: `「${name}」を追加しました！`,
      color: "teal",
      autoClose: 3000, //3秒後に閉じる
    });

    // 入力をリセットして次の登録に備える
    setName("");
    setCycleDays(30);
    setLastPurchasedAt(new Date());
    setQuantity(1);
    setUnit("個");
  };

  return (
    <Card withBorder shadow="sm" radius="md" p="md">
      <Title order={4} mb="md">
        新しく日用品を登録
      </Title>
      <form onSubmit={handleSubmit}>
        <Stack gap="sm">
          <TextInput
            label="商品名"
            placeholder="例: シャンプー"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Group grow>
            <NumberInput
              label="在庫数"
              min={0}
              value={quantity}
              onChange={setQuantity}
              required
            />
            <TextInput
              label="単位"
              placeholder="個 / 本 / パック"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            />
          </Group>

          <NumberInput
            label="補充目安（日）"
            min={1}
            value={cycleDays}
            onChange={setCycleDays}
            required
          />
          <DateInput
            label="前回購入日"
            placeholder="日付を選択"
            locale="ja"
            valueFormat="YYYY/MM/DD"
            value={lastPurchasedAt}
            onChange={setLastPurchasedAt}
            required
          />
          <Button type="submit" color="teal" fullWidth mt="xs">
            登録する
          </Button>
        </Stack>
      </form>
    </Card>
  );
}

export default ItemForm;
