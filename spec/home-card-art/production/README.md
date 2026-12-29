# Chibi 直式卡圖正式素材

## 新增：藍鵲工作台（2026-12-24）

- 第十一張卡，與其他卡同規格：靜態 WebP 750 × 1050（34 KB）＋每 6.9 秒眨眼 160ms 的動畫 WebP（37 KB）。提示詞在 `manifest.json`、`animation-manifest.json`。
- 主角是台灣藍鵲本身（黑頭、紅嘴、藍羽、白尖長尾），朝右唸稿；稿紙與字卡刻意留白，避免生成錯字。
- 風格參考 `style-board-v3-chibi.png` 與 `pokemon-agent-pets.png`。原稿 1280 × 1792、眨眼影格 1060 × 1484，皆為 5:7；PNG 只留本機。

## 角色微動版（2026-12-09）

- 十張真實動畫 WebP 已接上首頁，仍為 **750 × 1050、5:7**，合計 **466.4 KiB**。原本十張靜態 WebP 保留。
- 九張角色每隔 4.2–6.63 秒眨眼 160ms；Drama 3 原畫已閉眼，改為唱歌嘴形微動 380ms。不同卡片使用不同週期。
- [動畫 WebP 壓縮包](chibi-cards-animated-webp.zip)；網站素材：`src/pages/home/assets/cards/chibi/animated/`。
- 使用內建 **image_gen** 逐張編修眼睛／嘴形；原始第二影格在 `animation-frames/`（PNG 依既有規則僅留本機）。[完整提示詞、區域與播放時間](animation-manifest.json)。
- 編碼保留原 WebP 為完整第一影格，第二影格只覆蓋眼睛／嘴形區域，邊緣 6px 羽化；背景與道具維持原圖，減少接縫與檔案體積。這是兩影格表情微動，沒有新增肢體骨架或逐格呼吸。
- `CardArtImage.tsx` 使用 `<picture>` 選擇動圖；減少動態模式、拖曳、隱藏與牌庫中的卡使用靜態原畫。牌庫挑選面板中的可見卡正常播放。既有 CSS 整圖微晃與指標視差保留。
- 同輪檢查使用者新增的牌庫／起手七張：修正抽走最後一張後未清除面板開啟狀態；牌庫中的卡也暫停 CSS 微動。
- 驗證：建置、首頁與匯出腳本 ESLint 通過；十檔均有 2 個影格、750 × 1050、無限循環，逐張檢查合成後表情。Chrome 實測起手七張、連續抽牌、最後一張關閉、Delete 放回不重開、重新開局、十張動圖來源載入，無 console error。減少動態的來源切換以程式檢查確認，未更動作業系統偏好。
- 重製：在本機 PNG 原稿齊全且有 `cwebp`、`webpmux`、`ffmpeg` 時，執行 `node scripts/build-card-animations.mjs`；可加卡片 slug 只重製指定卡。

以下為 2026-12-08 靜態原畫交付記錄。

2026-12-08。依使用者指示套用 Chibi 風格、補齊其他專案、交錯角色方向、提供 WebP，並改為適合卡片的直式比例。

## 交付

- **十張卡**：Rex 自介 + UI 設計試衣間 + 八個精選專案。
- **正式比例：5:7**，WebP 每張 **750 × 1050**，品質 86；總計 442.3 KiB。
- [全部 WebP 壓縮包](chibi-cards-webp.zip)。
- PNG 原稿：`portrait-png/`（只留本機，不進版控；`.gitignore` 排除本目錄所有 PNG 與 ZIP）。九張為 1060 × 1484，一張為 1061 × 1483（角色鍛造），輸出時統一為精確 5:7。
- [完整生成提示詞與素材清單](manifest.json)。生成工具是內建 image_gen，參考圖為 [Chibi 風格板](../style-board-v3-chibi.png)。
- `landscape-drafts/` 為使用者補充比例要求之前生成的五張橫式草稿，不用於首頁。
- v1、v2 與 v3 風格板保留作提案歷程；本目錄為目前實際套用版本。

## 卡片構圖

每張採單一角色／主體群，淡藍技能、灰藍環境與一致的 2 頭身插畫。角色與主要道具在上方，下方約 38% 留作卡名、說明與標籤。保留完整直式原畫，不裁回橫式。

方向以下列動作配置交錯；不是用 CSS 鏡射同一張圖：

| 卡片 | 朝向／動作 | 網站素材 | 原稿 |
|---|---|---|---|
| Rex 卡牌召喚師 | 正面，出牌朝左 | [WebP](../../../src/pages/home/assets/cards/chibi/intro.webp) | [PNG](portrait-png/intro.png) |
| UI 設計試衣間 | 角色在右，施法朝左 | [WebP](../../../src/pages/home/assets/cards/chibi/templates.webp) | [PNG](portrait-png/templates.png) |
| ThreadsBot | 信使朝左飛躍 | [WebP](../../../src/pages/home/assets/cards/chibi/threads-bot.webp) | [PNG](portrait-png/threads-bot.png) |
| lumi-chat-room | 正面，兩側對話環繞 | [WebP](../../../src/pages/home/assets/cards/chibi/lumi-chat-room.webp) | [PNG](portrait-png/lumi-chat-room.png) |
| RPG Maker Character Forge | 角色在左，落槌朝右下 | [WebP](../../../src/pages/home/assets/cards/chibi/rpgmaker-character-forge.webp) | [PNG](portrait-png/rpgmaker-character-forge.png) |
| Drama 3 TTS | 正面偏左，向上唱 | [WebP](../../../src/pages/home/assets/cards/chibi/drama-3.webp) | [PNG](portrait-png/drama-3.png) |
| fishing-work | 向右潛行，回頭看左 | [WebP](../../../src/pages/home/assets/cards/chibi/fishing-work.webp) | [PNG](portrait-png/fishing-work.png) |
| 寶可夢牧場 Agent | 正面迎向玩家 | [WebP](../../../src/pages/home/assets/cards/chibi/pokemon-agent-pets.webp) | [PNG](portrait-png/pokemon-agent-pets.png) |
| VRM Chat Widget | 角色在右，探身朝左 | [WebP](../../../src/pages/home/assets/cards/chibi/vrm-chat-widget.webp) | [PNG](portrait-png/vrm-chat-widget.png) |
| codex-forge | 左側策士，指向右下圖板 | [WebP](../../../src/pages/home/assets/cards/chibi/codex-forge.webp) | [PNG](portrait-png/codex-forge.png) |

角色和道具是專案功能的插畫隱喻，不作為產品實際角色設定或截圖。codex-forge 最終生成的是戴貝雷帽與眼鏡的紫銀髮策士，朝右操作圖板；以最終圖片為準。

## 首頁套用

- `src/pages/home/content/cards.ts`：九張專案圖改引用 `assets/cards/chibi/`。
- `CardFace.tsx`：原 106px 高橫向圖窗改成卡面內全幅直式插畫；卡名 top=142px、說明 top=173px、底部標籤維持原位。兩行摘要，完整介紹仍可點開。
- `deck.css`：下方漸層接到當前主題卡面，讓深淺主題都能閱讀文字。
- `HeroArt.tsx`：改用新直式英雄 WebP，保留卡片傾斜、整圖微動與閃卡效果。舊人物分層、泡泡及眨眼貼片不再疊用；此版沒有獨立眨眼動畫。減少動態模式停用原畫微動。
- 舊卡圖檔案保留，未刪除；目前程式不再引用舊卡圖組。

## 驗證

- `npm run build` 通過（包含 TypeScript）。
- 三個修改的 TS／TSX 檔案 ESLint 通過；`git diff --check` 通過。
- 十個 WebP 逐一檢查 RIFF／WEBP 標頭與尺寸，皆為 750 × 1050；十張 PNG 原稿存在。
- 瀏覽器實測：十張圖片均載入、九張手牌可點擊放上場地、桌面深淺主題都可呈現、卡名與說明落在下方區域。
- 手機 390 × 844：頁面 scrollWidth 為 390、無水平溢出；點 ThreadsBot 可開啟介紹並關閉。手機全牌上場時卡片縮小是原本場地佈局行為。
- 瀏覽器檢查沒有 error 層級的主控台訊息。
- 先前額度限制造成的瀏覽器阻擋已解除，本輪已完成上述驗收。
- 未 commit、push 或部署。

## 重製 WebP

在專案根目錄執行（需要本機 cwebp）：

```sh
for png in spec/home-card-art/production/portrait-png/*.png; do
  name=$(basename "$png" .png)
  cwebp -quiet -q 86 -m 6 -resize 750 1050 "$png" -o "src/pages/home/assets/cards/chibi/$name.webp"
done
```

提示詞中的 1280 × 1792 是生成請求尺寸；工具實際輸出尺寸以上述 PNG 記錄為準。不要將範例請求尺寸誤寫成實際產物尺寸。

