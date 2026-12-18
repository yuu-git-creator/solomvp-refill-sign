import { useState } from "react";
import {
  Card,
  TextInput,
  NumberInput,
  Button,
  Stack,
  Title,
  Text,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import dayjs from "dayjs";
import "dayjs/locale/ja";

function ItemForm({ onAdd }) {
  const [name, setName] = useState("");
  const [cycleDays, setCycleDays] = useState(30);
  const [lastPurchasedAt, setLastPurchasedAt] = useState(new Date());
  const [savedMessage, setSavedMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      name,
      cycle_days: Number(cycleDays),
      last_purchased_at: dayjs(lastPurchasedAt).format("YYYY-MM-DD"),
    });

    // 入力をリセットして次の登録に備える
    setSavedMessage(`「${name}」 を登録しました！`);
    setName("");
    setCycleDays(30);
    setLastPurchasedAt(new Date());

    // 3秒後にメッセージを消す
    setTimeout(() => setSavedMessage(""), 3000);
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
          {savedMessage && (
            <Text size="sm" c="teal" ta="center" fw={600}>
              {savedMessage}
            </Text>
          )}
        </Stack>
      </form>
    </Card>
  );
}

export default ItemForm;
