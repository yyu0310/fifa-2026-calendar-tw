# FIFA 2026 世界杯 — Google Calendar

针对 2026 FIFA 世界杯，收录台湾 Google Trends 搜索热度较高的 6 支球队小组赛（韩国、日本、法国、阿根廷、葡萄牙、英格兰），以及 32 强到决赛的淘汰赛占位活动。

---

## 方案 A：订阅公开日历（推荐）

不需要任何设置，点链接就能加进 Google Calendar。

**[加入 Google Calendar](https://calendar.google.com/calendar/r?cid=8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b@group.calendar.google.com)**

**浏览器查看：**
https://calendar.google.com/calendar/embed?src=8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b%40group.calendar.google.com&ctz=Asia%2FTaipei

**加入 Apple Calendar 或其他 App（iCal 链接）：**
```
https://calendar.google.com/calendar/ical/8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b%40group.calendar.google.com/public/basic.ics
```

> 淘汰赛活动目前为占位标题（例如「⚽ 32强 第1场」），小组赛结束、对战组合确定后会更新。

---

## 方案 B：自行部署到你的日历

如果你想把赛事加进自己管理的 Google Calendar，用这个方式。

### 事前准备

- 一个 Google 账号
- 一个你有编辑权限的 Google Calendar（需要 Calendar ID）
- 进入 [Google Apps Script](https://script.google.com)

### 步骤

1. 打开 [Google Apps Script](https://script.google.com)，新建项目。
2. 把 `add_fifa_matches_to_calendar.gs` 的完整内容粘贴进去。
3. 把文件顶端的 `YOUR_CALENDAR_ID_HERE` 换成你的 Google Calendar ID。
   - 取得 Calendar ID：打开 [Google Calendar](https://calendar.google.com) → 选取目标日历 → 设置 → 往下滚到「整合日历」→ 复制 Calendar ID（格式类似 `xxx@group.calendar.google.com`）。
4. 依次执行以下函数：
   - `addFIFAMatches()` — 添加 18 场小组赛
   - `addKnockoutPlaceholders()` — 添加 26 场淘汰赛占位活动
   - `addOpeningMatch()` — 添加开幕战（墨西哥 vs. 南非）
5. 确认日历里的活动无误后，删除或停用脚本，避免重复执行。

### 配置项目

| 项目 | 位置 | 说明 |
|---|---|---|
| `CALENDAR_ID` | 文件顶端第 16 行 | 换成你的 Google Calendar ID |

### 函数说明

| 函数 | 功能 |
|---|---|
| `addFIFAMatches()` | 添加 6 支球队共 18 场小组赛 |
| `addKnockoutPlaceholders()` | 添加 26 场淘汰赛占位活动（32 强到决赛） |
| `addOpeningMatch()` | 单独添加开幕战 |
| `resetFIFAMatches()` | 删除旧版活动（无 emoji 版本），重新添加小组赛 |
| `deleteOldFIFAMatches()` | 只删除无 emoji 的旧版活动 |

---

## 涵盖内容

**小组赛：18 场，6 支球队**

| 球队 | 组别 | 台湾 Google Trends 热度 |
|---|---|---|
| 韩国 | A 组 | 孙兴慜，亚洲区高关注 |
| 日本 | F 组 | 地缘亲近，搜索量持续高 |
| 法国 | I 组 | 姆巴佩，夺冠热门 |
| 阿根廷 | J 组 | 梅西，台湾搜索量最高 |
| 葡萄牙 | K 组 | C 罗 |
| 英格兰 | L 组 | 英超球迷基本盘 |

**淘汰赛占位：26 场活动** — 32 强（16）、16 强（8）、8 强（4）、准决赛（2）、季军赛（1）、决赛（1）

---

## 注意事项

- 未涵盖全部 48 场小组赛，只选以上 6 支球队。
- 淘汰赛活动标题为占位文字，小组赛结束前不会有具体对战组合。
- 脚本不会自动更新。若赛程有调整，需手动重新执行。

---

## 许可证

MIT License，详见 [LICENSE](LICENSE)。
