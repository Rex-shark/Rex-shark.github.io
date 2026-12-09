# Chibi（Q 版）卡圖比較稿 v3

> 目前已選定 Chibi 並完成十張 5:7 直式卡圖，正式素材與套用結果請見 [production/README.md](production/README.md)。本文件保留當時提案內容。

2026-12-08。依使用者「Chibi（Q 版）風格看看」製作的探索版本，尚未選定或取代 v2。

- 圖片：[style-board-v3-chibi.png](style-board-v3-chibi.png)。
- 對照：[v2 遊戲插畫](style-board-v2.png)。
- 生成方式：內建 image_gen，以 v2 風格板為參考；未修改首頁素材。
- 實際輸出：1536 × 1024，2 × 2 排列，每格 3:2。

## 本版差異

保留 v2 的四個身份、技能與灰藍奇幻公會配色。將角色改成約 2–2.2 頭身，大頭短身、圓潤臉頰、短手腳、大眼與誇張表情；服裝皺褶簡化，輪廓線更清楚。使用完整全身與一個出招動作呈現遊戲感。

| 位置 | 角色 | 動作 |
|---|---|---|
| 左上 | 鯊魚帽卡牌召喚師 | 抬腳前進、打出三張卡 |
| 右上 | UI 換裝法師 | 用畫筆魔杖切換視窗外觀 |
| 左下 | 聲音吟遊詩人 | 開心唱出聲波 |
| 右下 | 角色素材鍛造師 | 敲出角色素材與兩種投影 |

## 目視檢視與後續製作

四個角色均為完整全身，材質為 2D 插畫，沒有回到 v1 陶瓷模型方向。角色輪廓、表情與職業道具能相互區分。

此圖仍為風格比較稿，不能直接切格當正式素材。生成結果的腳底、台座與鍛造接觸點仍偏下，正式製作須把人物群縮小約 10–15%，預留真正的底部 15% 安全區，再檢查現有卡名條遮擋。帽子與能量弧亦需保留邊緣餘量。

後續若選用此方向，沿用 [v2 題材規劃](art-direction-v2.md) 的十張卡，人物比例統一改成此版 Chibi。每張以同一張 Chibi 風格板為參考逐張生成，避免各卡頭身比與線條粗細漂移。英雄動畫需要重新製作對齊圖層與眨眼座標。

尚未進行網站套圖、卡窗縮圖或深淺主題實測。

## 完整實際生圖提示詞

參考圖：style-board-v2.png。

```text
Use case: style-transfer.
Asset type: Chibi character art-direction comparison sheet for a fantasy portfolio card deck.
Transform the provided four-panel reference into a TRUE SUPER-DEFORMED CHIBI 2D ILLUSTRATION edition. Retain its four character identities, professions, panel order and blue-gray fantasy-guild palette, but REDRAW anatomy, poses and framing comprehensively for genuinely tiny cute adventurers. Do not merely enlarge eyes on the original normal bodies.
Output ONE landscape 1536x1024 art sheet, exact 2x2 equal panels, each a landscape 3:2 scene, thin dark gutters, no headings, text, numbers, labels, card frame, or UI.
CRITICAL CHIBI PROPORTIONS: each complete character only 2 to 2.2 heads tall INCLUDING the head. A huge round head takes nearly half total height, very short torso, tiny short legs, chunky little boots, soft mittenlike small hands, plump cheeks, big expressive eyes and simple nose. The hat may increase overall head silhouette. SHOW COMPLETE BODY from hat to boots in EVERY panel so super-deformed proportions are unmistakable. Big props are toy-sized in-world fantasy equipment, NOT actual ceramic toys. All four figures share the same scale, rendering and anatomy system.
MEDIUM: charming premium 2D anime/chibi RPG character illustration, crisp selectively colored outlines, clean cel-painted shapes, subtle soft gradients, expressive brows and mouths, very simplified clothing folds, no miniature product photography, 3D clay, vinyl doll rendering, faceless icons or realistic anatomy. Playful magical card-game collectibility, character personality and active skill poses.
PALETTE: charcoal-blue #252A33 / indigo #343C5C and #46507A environments, periwinkle #8AB0FF and soft icy cyan magic, ivory clothes, natural warm skin. Limited dusty lavender accents, tiny antique amber highlights. Approximately 65% quiet blue-gray, 25% pale blue/ivory, 10% skin/support colors. Soft upper-left light and one localized skill glow. No full rainbow.
COMPOSITION: all panels have ONE complete chibi character with ONE iconic tool and ONE readable action. Character plus props fits within central 75% width and y=10%-84%. Head never clipped, feet never clipped. Leave 12-15% calm dark margin at bottom, generous side space. Use a single simple ground shadow/rock ledge and only one very faint distant guild arch silhouette, no detailed environment. Skill arc stays subordinate to face. No busy particles. Face and tool clearly readable as a tiny card thumbnail.
TOP LEFT: same original dark-haired shark-hood card duelist, now ultra-cute full-body chibi. Big blue shark hood with little dorsal fin and white tooth trim, round cheeks and spirited confident smile, short navy cape. A bouncy forward-step pose with one tiny boot lifted; one hand fans THREE blue cards toward viewer, other little arm stretched back. ONE simple curved cyan magic swish follows the cards. All fingers/hands simplified cleanly.
TOP RIGHT: same lavender-haired bespectacled wizard-designer in oversized indigo pointed hat, now full-body chibi with short little cloak and stubby boots. Delighted smile, reaching up with a tiny paintbrush wand to repaint ONE floating rounded window-shield. Shield contains only 3 abstract blank inset rectangles; TWO thin pale blue/lavender alternate skin plates hover closely behind. The window-shield is no taller than her giant head so it cannot overwhelm her.
BOTTOM LEFT: same dark-blue-haired voice bard, now full-body chibi, eyes joyfully shut and big singing smile, round cheek blush. Holding a short microphone staff with a tiny amber grille, feet wide in an enthusiastic performance pose, little free hand extended. One gentle blue sound ribbon, one simple small ivory theatre mask at belt. Full boots visible. No instruments or stage curtains.
BOTTOM RIGHT: same brown-haired ponytail sprite smith with goggles, now full-body chibi, determined adorable expression, short blue apron and chunky boots. Both hands swing one small chunky hammer toward a LOW tiny anvil, no taller than the character's knees; on it a single bright ivory humanoid asset token. A brief cyan curved magic trail carries two tiny alternate silhouette tiles above the anvil. Keep anvil, impact, hands and boots safely above the bottom quiet margin. No fire or clutter.
Make each character immediately loveable, comically compact, energetic and distinctly different in silhouette, all from ONE coherent game roster. Reduce detail relative to reference, preserve fantasy/game feel, match subdued blue-gray card-table surroundings.
```

