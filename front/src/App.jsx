import { useState, useEffect } from "react";
import {
  Container,
  Title,
  Tabs,
  Paper,
  Group,
  Button,
  Stack,
  Text,
  Badge,
} from "@mantine/core";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import { notifications } from "@mantine/notifications";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  // 上部タブ（"shopping" または "stock"）
  const [activeTab, setActiveTab] = useState("shopping");
  // 下部ナビのページ切り替え（"home" / "add" / "settings"）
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
      // setActivePage("home"); //追加後にホームに戻る 一旦コメントアウト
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
      notifications.show({
        title: "補充完了",
        message: `「${updated.name}」の購入日を更新しました`,
        color: "teal",
        autoClose: 3000,
      });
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
      notifications.show({
        title: "リストに追加",
        message: `「${updated.name}」を買い物リストへ移動しました`,
        color: "blue",
        autoClose: 3000,
      });
    }
  };

  // 削除 (DELETE)
  const handleDelete = async (id) => {
    const target = items.find((item) => item.id === id);
    const res = await fetch(`/api/items/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setItems(items.filter((item) => item.id !== id));
      notifications.show({
        title: "削除しました",
        message: target
          ? `「${target.name}」を削除しました`
          : "アイテムを削除しました",
        color: "red",
        autoClose: 3000,
      });
    }
  };

  // is_shopping_target で2つの配列に振り分け
  const shoppingList = items.filter((item) => item.is_shopping_target);
  const stockList = items.filter((item) => !item.is_shopping_target);

  return (
    <Container size="xs" pt="md" pb={90}>
      {/* 上部ヘッダー */}
      <header className="app-header">
        <Title order={2} ta="center" c="teal.7" mb="md">
          Refill Sign
        </Title>
      </header>

      <main>
        {/* ホーム画面（Mantine Tabs ＋ 一覧） */}
        {activePage === "home" && (
          <Tabs
            value={activeTab}
            onChange={setActiveTab}
            color="teal"
            variant="pills"
            radius="md"
          >
            <Tabs.List grow mb="md">
              <Tabs.Tab
                value="shopping"
                rightSection={
                  <Badge size="sm" color="red" variant="light" circle>
                    {shoppingList.length}
                  </Badge>
                }
              >
                買い物リスト
              </Tabs.Tab>
              <Tabs.Tab
                value="stock"
                rightSection={
                  <Badge size="sm" color="gray" variant="light" circle>
                    {stockList.length}
                  </Badge>
                }
              >
                ストック一覧
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="shopping">
              <ItemList
                title="買い物リスト（残り5日以下・追加済み）"
                items={shoppingList}
                listType="shopping"
                onPurchased={handlePurchased}
                onDelete={handleDelete}
              />
            </Tabs.Panel>

            <Tabs.Panel value="stock">
              <ItemList
                title="ストック一覧（余裕あり）"
                items={stockList}
                listType="stock"
                onAddToList={handleAddToList}
                onDelete={handleDelete}
              />
            </Tabs.Panel>
          </Tabs>
        )}

        {/* 追加画面 */}
        {activePage === "add" && <ItemForm onAdd={handleAddItem} />}

        {/* 設定画面 */}
        {activePage === "settings" && (
          <Stack gap="sm">
            <Title order={4}>設定・アプリ情報</Title>
            <Paper withBorder radius="md" p="md">
              <Text size="sm" c="dimmed">
                登録アイテム数
              </Text>
              <Text size="xl" fw={700}>
                {items.length} 件
              </Text>
            </Paper>
            <Paper withBorder radius="md" p="md">
              <Text size="sm" c="dimmed" mb={4}>
                自動振り分けルール
              </Text>
              <Text size="sm">
                残り日数が 5日以下 または
                手動で追加したアイテムが「買い物リスト」に自動で表示されます。
              </Text>
            </Paper>
          </Stack>
        )}
      </main>

      {/* 下部ナビゲーションバー */}
      <Paper className="bottom-nav" withBorder shadow="md" radius={0}>
        <Group grow gap={0} h="100%">
          <Button
            variant={activePage === "home" ? "light" : "subtle"}
            color={activePage === "home" ? "teal" : "gray"}
            radius={0}
            h="100%"
            onClick={() => setActivePage("home")}
          >
            ホーム
          </Button>
          <Button
            variant={activePage === "add" ? "light" : "subtle"}
            color={activePage === "add" ? "teal" : "gray"}
            radius={0}
            h="100%"
            onClick={() => setActivePage("add")}
          >
            追加
          </Button>
          <Button
            variant={activePage === "settings" ? "light" : "subtle"}
            color={activePage === "settings" ? "teal" : "gray"}
            radius={0}
            h="100%"
            onClick={() => setActivePage("settings")}
          >
            設定
          </Button>
        </Group>
      </Paper>
    </Container>
  );
}

export default App;
