# FIFA 2026 世界盃 — Google Calendar（台灣時間版）

把 2026 FIFA 世界盃賽事加進 Google Calendar，所有時間已換算為**台灣時間（UTC+8）**。涵蓋台灣球迷最關注的 6 支球隊小組賽（韓國、日本、法國、阿根廷、葡萄牙、英格蘭），加上 32 強到決賽的淘汰賽佔位活動。

---

## 方案 A：訂閱公開月曆（推薦）

不需要任何設定，點連結就能加進 Google Calendar。

**[加入 Google Calendar](https://calendar.google.com/calendar/r?cid=8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b@group.calendar.google.com)**

**瀏覽器查看：**
https://calendar.google.com/calendar/embed?src=8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b%40group.calendar.google.com&ctz=Asia%2FTaipei

**加入 Apple Calendar 或其他 App（iCal 連結）：**
```
https://calendar.google.com/calendar/ical/8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b%40group.calendar.google.com/public/basic.ics
```

> 淘汰賽活動目前為佔位標題（例如「⚽ 32強 第1場」），小組賽結束、對戰組合確定後會更新。

---

## 方案 B：自行部署到你的月曆

如果你想把賽事加進自己管理的 Google Calendar，用這個方式。

### 事前準備

- 一個 Google 帳號
- 一個你有編輯權限的 Google Calendar（需要 Calendar ID）
- 進入 [Google Apps Script](https://script.google.com)

### 步驟

1. 開啟 [Google Apps Script](https://script.google.com)，建立新專案。
2. 把 `add_fifa_matches_to_calendar.gs` 的完整內容貼入。
3. 把檔案頂端的 `YOUR_CALENDAR_ID_HERE` 換成你的 Google Calendar ID。
   - 取得 Calendar ID：開 [Google Calendar](https://calendar.google.com) → 選取目標月曆 → 設定 → 往下捲到「整合日曆」→ 複製 Calendar ID（格式像 `xxx@group.calendar.google.com`）。
4. 依序執行以下函式：
   - `addFIFAMatches()` — 加入 18 場小組賽
   - `addKnockoutPlaceholders()` — 加入 26 場淘汰賽佔位活動
   - `addOpeningMatch()` — 加入開幕戰（墨西哥 vs. 南非）
5. 確認月曆裡的活動無誤後，刪除或停用腳本，避免重複執行。

### 設定項目

| 項目 | 位置 | 說明 |
|---|---|---|
| `CALENDAR_ID` | 檔案頂端第 16 行 | 換成你的 Google Calendar ID |

### 函式說明

| 函式 | 功能 |
|---|---|
| `addFIFAMatches()` | 加入 6 支球隊共 18 場小組賽 |
| `addKnockoutPlaceholders()` | 加入 26 場淘汰賽佔位活動（32 強到決賽） |
| `addOpeningMatch()` | 單獨加入開幕戰 |
| `resetFIFAMatches()` | 刪除舊版活動（無 emoji 版本），重新加入小組賽 |
| `deleteOldFIFAMatches()` | 只刪除無 emoji 的舊版活動 |

---

## 涵蓋內容

**小組賽：18 場，6 支球隊**

| 球隊 | 組別 | 收錄原因 |
|---|---|---|
| 韓國 | A 組 | 孫興慜、亞洲地緣 |
| 日本 | F 組 | 地緣親近，逆轉黑馬 |
| 法國 | I 組 | 姆巴佩，奪冠大熱 |
| 阿根廷 | J 組 | 梅西，台灣社群聲量最高 |
| 葡萄牙 | K 組 | C 羅 |
| 英格蘭 | L 組 | 英超球迷基本盤 |

**淘汰賽佔位：26 場活動** — 32 強（16）、16 強（8）、8 強（4）、準決賽（2）、季軍戰（1）、決賽（1）

所有時間為**台灣時間（UTC+8）**。時間來源：Sky Sports 官方賽程（BST 換算 UTC+8）；開幕戰來自 ESPN。

---

## 注意事項

- 未涵蓋全部 48 場小組賽，只選台灣球迷關注度高的球隊。
- 淘汰賽活動標題為佔位文字，小組賽結束前不會有具體對戰組合。
- 腳本不會自動更新。若賽程有調整，需手動重新執行。
- 時間以賽前官方公布為準，賽中臨時改期不在自動涵蓋範圍。

---

## 授權

MIT License，詳見 [LICENSE](LICENSE)。
