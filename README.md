# 今晚食乜餸 · Tonight's Cantonese Dinner Picker 🍲

一個專為香港／廣東家庭設計嘅**純靜態網頁版晚餐揀餸工具**，中英文對照並附設實景家常菜相片，方便快速選出晚餐菜式及自動整理買餸清單，一鍵 WhatsApp 或顯示大字廚師卡俾工人姐姐準備晚餐。

A lightweight, zero-build, bilingual (Traditional Chinese + English) web app for quickly picking simple Cantonese home-style dinner dishes for your domestic helper.

## ✨ 主要功能 Features

- **35 款廣東家常菜（含 22 款屋企常食菜式，中英對照附圖）**：涵蓋清蒸馬友、蒸肉餅、菠菜炒肉碎、蒸蝦、香煎三文魚、燒肉叉燒、香檸手撕雞、翠玉瓜炒肉片、烤叉燒、煎雞翼、秋葵炒肉片、清蒸鯇魚腩、秋葵／蝦米蒸水蛋、餃子、南瓜蒸肉、豉椒炒蜆、西蘭花炒肉片、菜心炒牛肉、蒸粟米、炒薯絲、燉瘦肉湯等。
- **🏠 屋企常食篩選 & 📷 上傳實物相**：支援一鍵只睇自家 22 款常食菜式，並可在任何菜式詳情頁上傳自家煮好嘅實物相片。
- **一鍵配搭 Quick Pick**：支援「三餸一湯」、「兩餸一湯」、「簡單兩餸」隨機配搭，唔使日日諗食乜。
- **自動買餸清單 Auto Shopping List**：根據所選菜式自動整合所需中英文材料，避免漏買。
- **一鍵發送俾工人姐姐**：
  - 💬 **WhatsApp 發送**：自動排版日期、人數、中英菜名、買餸清單及煮食備註（少油少鹽、唔辣、7點食飯等）。
  - 📋 **複製中英清單**：方便貼去 Signal / WeChat / Notes。
  - 👀 **大字廚師卡（Visual Helper Card）**：大圖中英對照 + 煮法貼士 + 可勾選買餸清單，支援直接顯示或列印（`Print`）。
- **自訂自家菜式 & 最愛 & 歷史記錄**：支援上載相片新增屋企常食菜式、標記最愛 ❤️、查看最近食過嘅菜單（儲存於瀏覽器 `localStorage`）。

## 🚀 部署到 GitHub Pages（零設定）

本程式完全由純 HTML / CSS / JavaScript 組成，無需任何建置步驟（No build step required）：

1. 將整個資料夾上載至你的 GitHub Repository。
2. 進入 Repository 的 **Settings → Pages**。
3. 在 **Source** 選擇 `Deploy from a branch`，揀 `main` 分支及 `/ (root)`，按 **Save**。
4. 等約 1 分鐘即可透過 `https://<your-username>.github.io/<repo-name>/` 喺手機或電腦使用，亦可以「加入主畫面」當 App 用！

## ✏️ 如何永久新增菜式到預設清單

打開 `dishes.js`，在 `window.DEFAULT_DISHES` 陣列中加入新菜式物件，並把對應相片放進 `images/` 資料夾即可。
