/**
 * 2026 FIFA World Cup — Taiwan-focused Match Calendar
 * All times are in Taiwan Time (UTC+8)
 *
 * Setup:
 * 1. Replace YOUR_CALENDAR_ID_HERE below with your Google Calendar ID.
 * 2. Run addFIFAMatches() for group stage matches.
 * 3. Run addKnockoutPlaceholders() for knockout stage placeholders.
 * 4. Run addOpeningMatch() to add the opening match separately.
 * 5. Delete this script after confirming events to prevent duplicate runs.
 *
 * Time sources: Sky Sports official schedule (BST → UTC+8); opening match from ESPN.
 */

const CALENDAR_ID = "YOUR_CALENDAR_ID_HERE";

// Old event titles (without emoji) used to identify events for deletion
const OLD_TITLES = [
  "韓國 vs. 捷克", "墨西哥 vs. 韓國", "南非 vs. 韓國",
  "荷蘭 vs. 日本", "突尼西亞 vs. 日本", "日本 vs. 瑞典",
  "法國 vs. 塞內加爾", "法國 vs. 伊拉克", "挪威 vs. 法國",
  "阿根廷 vs. 阿爾及利亞", "阿根廷 vs. 奧地利", "約旦 vs. 阿根廷",
  "葡萄牙 vs. 剛果民主共和國", "葡萄牙 vs. 烏茲別克", "哥倫比亞 vs. 葡萄牙",
  "英格蘭 vs. 克羅埃西亞", "英格蘭 vs. 迦納", "巴拿馬 vs. 英格蘭",
];

function deleteOldFIFAMatches() {
  const cal = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!cal) throw new Error("Calendar not found. Check that the account has edit access to this calendar.");

  const start = new Date("2026-06-11T00:00:00+08:00");
  const end   = new Date("2026-06-29T00:00:00+08:00");
  const events = cal.getEvents(start, end);

  let deleted = 0;
  events.forEach((e) => {
    if (OLD_TITLES.includes(e.getTitle())) {
      e.deleteEvent();
      Logger.log(`🗑️ Deleted: ${e.getTitle()}`);
      deleted++;
    }
  });
  Logger.log(`\nDone. Deleted ${deleted} events.`);
}

function resetFIFAMatches() {
  deleteOldFIFAMatches();
  addFIFAMatches();
}

function addOpeningMatch() {
  const cal = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!cal) throw new Error("Calendar not found. Check that the account has edit access to this calendar.");

  const start = new Date("2026-06-12T03:00:00+08:00");
  const end   = new Date("2026-06-12T05:00:00+08:00");
  cal.createEvent("🏆 開幕戰｜🇲🇽 墨西哥 vs. 🇿🇦 南非", start, end, {
    description: "FIFA 2026 世界盃 開幕戰 A組\n場地：Estadio Azteca，墨西哥城\n時間來源：ESPN 官方資料（已換算台灣時間）",
  });
  Logger.log("✅ Opening match added: 2026-06-12 03:00 Taiwan Time");
}

function addKnockoutPlaceholders() {
  const cal = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!cal) throw new Error("Calendar not found. Check that the account has edit access to this calendar.");
  const TWO_HOURS = 2 * 60 * 60 * 1000;

  // All times in Taiwan Time (UTC+8). Source: Sky Sports BST +7h
  const matches = [
    // Round of 32 (16 matches)
    { title: "⚽ 32強 第1場",  start: "2026-06-29T03:00:00+08:00", note: "A2 vs B2",        venue: "洛杉磯" },
    { title: "⚽ 32強 第2場",  start: "2026-06-30T01:00:00+08:00", note: "C1 vs F2",        venue: "休士頓" },
    { title: "⚽ 32強 第3場",  start: "2026-06-30T04:30:00+08:00", note: "E1 vs 最佳第3名", venue: "波士頓" },
    { title: "⚽ 32強 第4場",  start: "2026-06-30T09:00:00+08:00", note: "F1 vs C2",        venue: "瓜達拉哈拉" },
    { title: "⚽ 32強 第5場",  start: "2026-07-01T01:00:00+08:00", note: "E2 vs I2",        venue: "達拉斯" },
    { title: "⚽ 32強 第6場",  start: "2026-07-01T05:00:00+08:00", note: "I1 vs 最佳第3名", venue: "紐約/紐澤西" },
    { title: "⚽ 32強 第7場",  start: "2026-07-01T09:00:00+08:00", note: "A1 vs 最佳第3名", venue: "墨西哥城" },
    { title: "⚽ 32強 第8場",  start: "2026-07-02T00:00:00+08:00", note: "L1 vs 最佳第3名", venue: "亞特蘭大" },
    { title: "⚽ 32強 第9場",  start: "2026-07-02T04:00:00+08:00", note: "G1 vs 最佳第3名", venue: "西雅圖" },
    { title: "⚽ 32強 第10場", start: "2026-07-02T08:00:00+08:00", note: "D1 vs 最佳第3名", venue: "舊金山灣區" },
    { title: "⚽ 32強 第11場", start: "2026-07-03T03:00:00+08:00", note: "H1 vs J2",        venue: "洛杉磯" },
    { title: "⚽ 32強 第12場", start: "2026-07-03T07:00:00+08:00", note: "K2 vs L2",        venue: "多倫多" },
    { title: "⚽ 32強 第13場", start: "2026-07-03T11:00:00+08:00", note: "B1 vs 最佳第3名", venue: "溫哥華" },
    { title: "⚽ 32強 第14場", start: "2026-07-04T02:00:00+08:00", note: "D2 vs G2",        venue: "達拉斯" },
    { title: "⚽ 32強 第15場", start: "2026-07-04T06:00:00+08:00", note: "J1 vs H2",        venue: "邁阿密" },
    { title: "⚽ 32強 第16場", start: "2026-07-04T09:30:00+08:00", note: "K1 vs 最佳第3名", venue: "堪薩斯城" },

    // Round of 16 (8 matches)
    { title: "⚽ 16強 第1場", start: "2026-07-05T01:00:00+08:00", note: "第1場勝 vs 第4場勝",   venue: "休士頓" },
    { title: "⚽ 16強 第2場", start: "2026-07-05T05:00:00+08:00", note: "第3場勝 vs 第6場勝",   venue: "費城" },
    { title: "⚽ 16強 第3場", start: "2026-07-06T04:00:00+08:00", note: "第2場勝 vs 第5場勝",   venue: "紐約/紐澤西" },
    { title: "⚽ 16強 第4場", start: "2026-07-06T08:00:00+08:00", note: "第7場勝 vs 第8場勝",   venue: "墨西哥城" },
    { title: "⚽ 16強 第5場", start: "2026-07-07T03:00:00+08:00", note: "第12場勝 vs 第11場勝", venue: "達拉斯" },
    { title: "⚽ 16強 第6場", start: "2026-07-07T08:00:00+08:00", note: "第10場勝 vs 第9場勝",  venue: "西雅圖" },
    { title: "⚽ 16強 第7場", start: "2026-07-08T00:00:00+08:00", note: "第15場勝 vs 第14場勝", venue: "亞特蘭大" },
    { title: "⚽ 16強 第8場", start: "2026-07-08T04:00:00+08:00", note: "第13場勝 vs 第16場勝", venue: "溫哥華" },

    // Quarterfinals (4 matches)
    { title: "⚽ 8強 第1場", start: "2026-07-10T04:00:00+08:00", note: "16強第2場勝 vs 16強第1場勝", venue: "波士頓" },
    { title: "⚽ 8強 第2場", start: "2026-07-11T03:00:00+08:00", note: "16強第5場勝 vs 16強第6場勝", venue: "洛杉磯" },
    { title: "⚽ 8強 第3場", start: "2026-07-12T05:00:00+08:00", note: "16強第3場勝 vs 16強第4場勝", venue: "邁阿密" },
    { title: "⚽ 8強 第4場", start: "2026-07-12T09:00:00+08:00", note: "16強第7場勝 vs 16強第8場勝", venue: "堪薩斯城" },

    // Semifinals (2 matches)
    { title: "⚽ 準決賽 第1場", start: "2026-07-15T03:00:00+08:00", note: "8強第1場勝 vs 8強第2場勝", venue: "達拉斯" },
    { title: "⚽ 準決賽 第2場", start: "2026-07-16T03:00:00+08:00", note: "8強第3場勝 vs 8強第4場勝", venue: "亞特蘭大" },

    // Third-place match and Final
    { title: "⚽ 季軍戰",         start: "2026-07-19T05:00:00+08:00", note: "準決賽兩場敗隊",   venue: "邁阿密" },
    { title: "🏆 FIFA 2026 決賽", start: "2026-07-20T03:00:00+08:00", note: "準決賽兩場勝隊", venue: "紐約/紐澤西 MetLife Stadium" },
  ];

  let count = 0;
  matches.forEach((m) => {
    const startDate = new Date(m.start);
    const endDate = new Date(startDate.getTime() + TWO_HOURS);
    cal.createEvent(m.title, startDate, endDate, {
      description: `對戰組合：${m.note}\n場地：${m.venue}\n（隊伍待小組賽結束後確認）`,
    });
    Logger.log(`✅ Added: ${m.title}  ${startDate.toLocaleString()}`);
    count++;
  });

  Logger.log(`\nDone! Added ${count} knockout stage placeholder events.`);
}

function addFIFAMatches() {
  const cal = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!cal) throw new Error("Calendar not found. Check that the account has edit access to this calendar.");
  const TWO_HOURS = 2 * 60 * 60 * 1000;

  // All times in Taiwan Time (UTC+8)
  const matches = [
    // South Korea (Son Heung-min, Asia connection)
    { title: "🇰🇷 韓國 vs. 🇨🇿 捷克",       start: "2026-06-12T10:00:00+08:00", group: "A組", venue: "瓜達拉哈拉" },
    { title: "🇲🇽 墨西哥 vs. 🇰🇷 韓國",      start: "2026-06-19T09:00:00+08:00", group: "A組", venue: "瓜達拉哈拉" },
    { title: "🇿🇦 南非 vs. 🇰🇷 韓國",         start: "2026-06-25T09:00:00+08:00", group: "A組", venue: "蒙特雷" },

    // Japan (nearby, dark horse potential)
    { title: "🇳🇱 荷蘭 vs. 🇯🇵 日本",         start: "2026-06-15T04:00:00+08:00", group: "F組", venue: "達拉斯" },
    { title: "🇹🇳 突尼西亞 vs. 🇯🇵 日本",     start: "2026-06-21T12:00:00+08:00", group: "F組", venue: "蒙特雷" },
    { title: "🇯🇵 日本 vs. 🇸🇪 瑞典",          start: "2026-06-26T07:00:00+08:00", group: "F組", venue: "達拉斯" },

    // France (Mbappé, title favorite)
    { title: "🇫🇷 法國 vs. 🇸🇳 塞內加爾",     start: "2026-06-17T03:00:00+08:00", group: "I組", venue: "紐約/紐澤西" },
    { title: "🇫🇷 法國 vs. 🇮🇶 伊拉克",        start: "2026-06-23T05:00:00+08:00", group: "I組", venue: "費城" },
    { title: "🇳🇴 挪威 vs. 🇫🇷 法國",          start: "2026-06-27T03:00:00+08:00", group: "I組", venue: "波士頓" },

    // Argentina (Messi, highest buzz in Taiwan)
    { title: "🇦🇷 阿根廷 vs. 🇩🇿 阿爾及利亞", start: "2026-06-17T09:00:00+08:00", group: "J組", venue: "堪薩斯城" },
    { title: "🇦🇷 阿根廷 vs. 🇦🇹 奧地利",      start: "2026-06-23T01:00:00+08:00", group: "J組", venue: "達拉斯" },
    { title: "🇯🇴 約旦 vs. 🇦🇷 阿根廷",        start: "2026-06-28T10:00:00+08:00", group: "J組", venue: "達拉斯" },

    // Portugal (Ronaldo)
    { title: "🇵🇹 葡萄牙 vs. 🇨🇩 剛果民主共和國", start: "2026-06-18T01:00:00+08:00", group: "K組", venue: "休士頓" },
    { title: "🇵🇹 葡萄牙 vs. 🇺🇿 烏茲別克",       start: "2026-06-24T01:00:00+08:00", group: "K組", venue: "休士頓" },
    { title: "🇨🇴 哥倫比亞 vs. 🇵🇹 葡萄牙",       start: "2026-06-28T07:30:00+08:00", group: "K組", venue: "邁阿密" },

    // England (Premier League fan base)
    { title: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 英格蘭 vs. 🇭🇷 克羅埃西亞", start: "2026-06-18T04:00:00+08:00", group: "L組", venue: "達拉斯" },
    { title: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 英格蘭 vs. 🇬🇭 迦納",     start: "2026-06-24T04:00:00+08:00", group: "L組", venue: "波士頓" },
    { title: "🇵🇦 巴拿馬 vs. 🏴󠁧󠁢󠁥󠁮󠁧󠁿 英格蘭",     start: "2026-06-28T05:00:00+08:00", group: "L組", venue: "紐約/紐澤西" },
  ];

  let count = 0;
  matches.forEach((m) => {
    const startDate = new Date(m.start);
    const endDate = new Date(startDate.getTime() + TWO_HOURS);
    cal.createEvent(m.title, startDate, endDate, {
      description: `FIFA 2026 世界盃 ${m.group} 小組賽\n場地：${m.venue}\n時間來源：Sky Sports 官方賽程（已換算台灣時間）`,
    });
    Logger.log(`✅ Added: ${m.title}  ${startDate.toLocaleString()}`);
    count++;
  });

  Logger.log(`\nDone! Added ${count} group stage matches.`);
  Logger.log("Delete or disable this script after confirming events to prevent duplicate runs.");
}
