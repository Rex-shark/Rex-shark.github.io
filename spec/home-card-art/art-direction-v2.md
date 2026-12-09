# 首頁卡圖 v2：灰藍奇幻公會

> 目前已選定 Chibi 並完成十張 5:7 直式卡圖，正式素材與套用結果請見 [production/README.md](production/README.md)。本文件保留當時提案內容。

2026-12-08。使用者回饋 v1「不夠遊戲性」，本版為新的提案方向，尚未定案。
目前應參照本文件與 [v2 風格板](style-board-v2.png)。v1 的微雕、陶瓷材質和產品棚拍構圖不再作為後續生成依據。

## 首頁如何延續到卡圖

首頁仍是灰藍新擬態牌桌。卡圖延續首頁的深灰藍、靛藍、柔和受光和圓潤形狀，改以 **同一個奇幻公會裡的角色、職業與技能** 組成牌組。

卡牌有三個辨識層次：先看角色輪廓，再看他正在施展的動作，最後才是專案的功能隱喻。讓玩家感覺抽到一張可以出場的卡。

## 本版視覺稿

[style-board-v2.png](style-board-v2.png) 為內建 image_gen 生成的 2 × 2 風格板，總尺寸 1536 × 1024；四格均為 3:2 橫向研究稿：

| 位置 | 卡片 | 遊戲化表現 |
|---|---|---|
| 左上 | Rex 自介 | 鯊魚帽召喚師向前打出三張卡，青藍能量弧引導視線 |
| 右上 | UI 設計試衣間 | 換裝法師用畫筆魔杖替視窗盾牌更換外觀 |
| 左下 | Drama 3 TTS | 吟遊詩人以麥克風法杖施展聲波技能 |
| 右下 | RPG Maker Character Forge | 素材鍛造師敲出同一角色的不同素材形態 |

這是美術方向稿，不是已可上站的四張正式素材。已目視檢視：四格畫法、色系與世界觀一致，動作與道具各有辨識。正式生成時需改善局部留白：吟遊詩人的伸手、法師右側光片靠邊，鍛造師的鐵砧與技能接觸點靠下。不能直接裁風格板上站。

## 統一規範

- **畫法**：2D 遊戲插畫；清楚的大色塊、適量輪廓線、柔和厚塗受光。約 3–4 頭身的親切冒險角色。所有角色共用比例與細節密度。
- **色彩**：約 65% 深灰藍／靛藍／石板灰，25% 淡藍／青藍／象牙白，10% 輔色。膚色自然。暖金、淡紫只服務辨識，不各自形成整張卡的主色。
- **光影**：共用左上柔光；允許一個局部技能光源，但亮部集中在臉、手、核心道具。
- **構圖**：一個主體群、一個正在發生的動作、一個招牌道具。最多兩個次要元素；技能只用一條主要能量弧或一組簡單光形。
- **背景**：低對比、低細節的局部環境，例如公會拱門、岩石或舞台輪廓。可換場景類型，但共同維持靛藍霧氣與安靜外圍。
- **差異**：角色、機械使魔、召喚獸和技能卡可共存，避免十張全是相同姿勢的法師。統一的是美術語言。
- **禁止**：滿版彩虹、粒子雨、多個亮點、堆滿家具、金色花邊、複雜場景敘事、每張更換畫風。圖內不畫卡框、卡名、數值或文字。

## 正式卡圖構圖

沿用現有卡片 UI：原稿 1536 × 1024，輸出 WebP 768 × 512，圖窗約 149 × 106。

- 視覺重心約 x=50%、y=45%，人物可偏左但道具需一起收在中央。
- 臉、手、主要道具放在 x=15–85%、y=12–76%。
- 主角群約占寬 65–75%；披風與霧氣可以延伸到邊界。
- 下方 15% 只留低對比環境，不能放技能觸發點或角色表情。
- 裝飾能量弧可以被裁，臉、持卡的手、麥克風、鍛造中的素材必須完整。
- 在實際圖窗檢查左右裁切、卡名遮擋與左上編號球，再驗收手牌縮圖、深淺主題。
- 本輪只生成設計稿，未進行瀏覽器驗收，也未替換網站圖片。

## 十張卡的角色／技能規劃

| 卡片 | 角色定位與主要動作 | 專案辨識要點 |
|---|---|---|
| Rex | 鯊魚帽卡牌召喚師，向前打出三張卡 | 延續原英雄識別；後續重做動畫分層與眨眼座標 |
| UI 設計試衣間 | 換裝法師，以畫筆魔杖替視窗盾牌換外觀 | 內容格局相同，外皮改變 |
| ThreadsBot | 機械信使，將一份新聞卷軸轉成訊息紙鳥 | 新聞輸入、貼文輸出；一隻紙鳥即可 |
| ai-chatroom | 公會 AI 夥伴，把兩枚隊友通訊徽記接成對話 | 用夥伴互動辨識多人聊天，不塞三個大人物 |
| RPG Maker Character Forge | 素材鍛造師，敲出角色的不同素材形態 | 同一角色對應立繪／表情／戰鬥素材，不做不同英雄大軍 |
| Drama 3 TTS | 聲音吟遊詩人，以麥克風法杖施展聲波 | 一個情緒面具作次要符號 |
| fishing-work | 潛行玩家，翻開工作卷冊露出遊戲控制器 | 工作偽裝與遊戲，不依名稱畫釣魚 |
| 寶可夢牧場 Agent | 召喚獸從小型召喚印記探出，亮起狀態標記 | 強調 agent 狀態的桌寵隱喻，無整片牧場 |
| VRM Chat Widget | 虛擬吟唱者，從視窗傳送門探身回應 | 角色、視窗、語音；與無人物的通訊符號區分 |
| codex-forge | 戰術策士，將隊伍討論凝成可操作原型圖板 | 討論轉原型；不再使用與角色素材鍛造重複的鐵砧 |

上述都是插畫隱喻，不是新增產品功能或實際產品角色設定。

## 後續生圖提示詞骨架

每次用 v2 風格板當美術參考，單獨生成一張；不再引用 v1 霧面小模型圖。風格板目前屬提案，不能稱為使用者已核准版本。

```text
Use case: illustration-story.
Create one 1536x1024 landscape fantasy adventure-card illustration.
Reference: style-board-v2.png, used only for shared art direction, character proportions, palette and painted lighting. Do not reproduce the grid or copy another card's subject.
Style: expressive stylized 2D indie RPG illustration, broad clean painted shapes, selective contour accents, softly painted volume, friendly 3–4-head-tall adventurers. One coherent moonlit blue-gray guild world.
Palette: 65% charcoal-blue #252A33, indigo #343C5C/#46507A and slate; 25% icy blue #8AB0FF, cyan and ivory; 10% restrained lavender or amber accent and natural skin.
Light: broad soft upper-left key, with one localized skill glow.
Subject and action: [one row from the card plan].
Composition: one central action group, one clear gesture, one defining prop, at most two supporting elements. One broad skill arc. Face, hands and core prop safely within x=15–85%, y=12–76%. Lower 15% quiet. Main group occupies 65–75% image width, with calm peripheral space. Readable in a 149x106 card-art window.
Background: one faint low-contrast environmental silhouette in indigo mist. No detailed room.
Avoid: ceramic figurines, product photography, flat app icons, photorealism, rainbow effects, particle showers, crowded props, multiple competing light sources, text, numbers, logos, card frame, labels or UI overlays.
```

## 本次生成的完整提示詞

```text
Use case: illustration-story.
Asset type: a unified art-direction concept sheet for collectible fantasy game card illustrations in a portfolio website.
Create ONE landscape 1536x1024 image, arranged as an exact 2-column by 2-row grid of FOUR equal landscape 3:2 paintings, separated by very thin charcoal gutters. Each panel is full-bleed artwork. No card frames, titles, text, typography, numbers, UI or logos. This is a painted illustration contact sheet, NOT a diagram or interface.
ART DIRECTION: playful premium indie RPG / collectible adventure-card illustration, stylized 2D digital painting with confident clean contour accents, broad cel-painted shapes, soft painterly lighting and carefully controlled detail. Strong appealing character silhouettes, expressive faces, visible purpose and action. Slightly chibi adventurers about 3.5 heads tall, dynamic three-quarter poses, clothing with a few clear folds. Definitely NOT ceramic figurines, clay toys, product renders, flat app icons, photorealism or generic corporate art.
WORLD AND COHESION: all four belong to the same moonlit blue-gray fantasy guild, same artist, same rendering, same camera distance, same character proportions. Homepage uses a charcoal-blue #252A33 soft-neumorphic tabletop and indigo #343C5C / #46507A cards; artwork should harmonize through those hues and soft upper-left key light, while the artwork itself is genuinely adventurous and animated. About 65% charcoal/indigo/slate, 25% icy blue #8AB0FF/cyan/ivory for focal action, 10% limited supporting color such as muted lavender or small warm amber. Warm skin allowed. Avoid making everything monochrome or dull.
HIERARCHY: exactly ONE central character/action group per panel, filling about 65% width and 75% height; one big readable gesture and one iconic tool. Limit each to ONE broad magic motion arc and at most two subordinate props. Background is low-contrast simplified painted atmosphere with ONE faint environmental silhouette; not detailed scenery. Large quiet dark peripheral areas. Bright face/hands/tool at the focal center. Important content within central 80%, lower 12% stays quiet for a future card label. All panels comparable brightness and visual weight. Small sparks only if necessary, fewer than six per panel.
TOP LEFT — CARD DUELIST / Rex hero: an original cheerful young adventurer with dark blue hair, warm expressive eyes, distinctive blue shark-shaped hood with a dorsal fin and white tooth trim; short navy travel cape and fingerless gloves. Leaning forward in a confident card-casting action, one hand presents a fan of THREE blank blue magic cards, other hand directs one sweeping cyan arc. A small dark rocky ledge and a faint distant arch in mist. Keep his playful shark-hood identity prominent. No realistic weapons, no giant weapon, no printed card text.
TOP RIGHT — APPEARANCE MAGE / UI theme atelier: an original young wizard-designer in a slate-blue short cloak casting a change-of-outfit spell at ONE floating rectangular window-like magical shield. The shield has only 3 abstract inset shapes without symbols or text; two thin translucent alternate outer skins are peeling away from it along a single smooth arc, one dusty violet, one icy blue. Wizard holds a short brush-like wand; clear active gesture. Background only a faint atelier arch, no shelves or clothing shop. This represents changing UI themes with unchanged content.
BOTTOM LEFT — VOICE BARD / Drama 3: an original lively blue-cloaked bard with an expressive face, singing or projecting a voice into ONE antique microphone mounted on a short staff. One blue ribbon-shaped sound wave curls from the microphone; one small ivory theatrical half-mask hangs at the belt. Dynamic stage pose, no instrument. Background only a single low-contrast curved stage shape in blue-gray mist. Tiny amber microphone accent, no red curtain, no gold theatre or floating pages.
BOTTOM RIGHT — SPRITE SMITH / RPG character forge: an original small determined fantasy artisan in a blue leather apron strikes ONE ivory character-shaped token on a squat slate anvil with a small sculptural hammer. From the contact point, ONE controlled icy-blue motion arc lifts two simplified translucent alternate character silhouette plates; they read as the same asset in different forms, not extra people. Medium close composition, active downward gesture. Tiny warm amber accent at the contact point. Background only a dim stone arch, no fire, furnace, cluttered tools or exploding particles.
The overall feeling: an inviting playable deck of adventurers, magic skills and professions, with collectibility and personality, more game-like than decorative icons. Each scene tells one clear action at thumbnail size. Keep rendering consistently illustrated, rich but uncluttered, no sterile display plinths and no toy photography.
```

