# 首頁卡圖生圖提示詞 v1

> 目前已選定 Chibi 並完成十張 5:7 直式卡圖，正式素材與套用結果請見 [production/README.md](production/README.md)。本文件保留當時提案內容。

> 本版已因遊戲性不足而修訂。後續提示詞請參照 [v2 規範與提示詞](art-direction-v2.md)，不再用 v1 微雕參考圖生產新卡圖。

日期：2026-12-08。生成方式：內建 image_gen；未使用 CLI 或另接 API。

## 使用方式

1. 讀取 [art-direction.md](art-direction.md)。
2. 將 [style-board-v1.png](style-board-v1.png) 標為材質／色彩／光源參考，將 [templates-master-v1.png](templates-master-v1.png) 標為單張比例／構圖／主體尺度參考。
3. 每次只生成一張卡圖：共同提示詞 + 下表對應的 Subject。參考圖中的 UI 題材不應複製到其他卡。
4. 每張圖都用相同兩張參考，不要把上一張生成結果當成下一張唯一參考，以免風格逐步漂移。
5. 一致性驗收後才匯出 WebP、接入卡片。英雄分層另依美術規範處理。

## 共用提示詞

```text
Use case: stylized-concept.
Asset type: one illustration for a small portfolio card art window.
Reference 1 is the approved style contact sheet: match its material, limited palette, lighting and simplified shape language. Reference 2 is the single landscape master: match its framing, object scale, negative space and camera. References are style/composition references only; replace their subject with the requested Subject below.
Output: one single 1536x1024 landscape illustration, 3:2, opaque background. No contact sheet.
Style: premium smooth matte ceramic / satin resin miniature, shallow sculptural relief, rounded beveled shapes, restrained ambient occlusion. Same collection, same sculptor, same photo session as references.
Palette: seamless charcoal-blue #252A33 background, indigo #46507A / #343C5C, ivory #E9EDF3, restrained periwinkle #8AB0FF accents. Neutral materials dominate. No competing saturated colors.
Lighting: one broad soft light from upper left, soft contact shadow to lower right. Object brighter than the background, readable silhouette.
Camera: shallow three-quarter front view from slightly above, no wide-angle distortion.
Composition: one central compact object group. Visual center around x=50%, y=46%. Subject width 45-60% of canvas, height 55-65%. All defining features inside x=20-80%, y=15-78%; important facial and prop details inside x=25-75%. Lower 15% contains only background or soft shadow. Generous quiet negative space. Must remain recognizable in a 149x106 center-cropped art window with a label overlapping its bottom edge.
Subject: [INSERT ONE SUBJECT FROM THE TABLE]
Constraints: one focal cluster, at most two subordinate symbolic elements. No titles, lettering, code, logos, numbers, watermark, card frame or UI outside the subject. No environment, room, scenery, complex narrative, tiny props, confetti, gold trim, fire, sparks, neon, glowing outlines, glass, chrome, glossy plastic, painterly texture, anime ink outlines or rainbow palette.
```

## 各卡 Subject

| slug | 加入共用提示詞的 Subject |
|---|---|
| intro | An original friendly half-body designer figurine wearing a muted blue shark hoodie, simple dark hair and tiny calm eyes, holding a fan of three blank ivory cards. Preserve the existing mascot's shark-hood identity while translating it into the same smooth sculptural material. |
| templates | One upright rounded browser-window sculpture, ivory body and indigo top bar, three small neutral circles and a few large abstract inset blocks. Two interchangeable blue/ivory surface plates tucked behind it signify switching visual themes. |
| threads-bot | One small rounded desktop robot reading a single folded ivory news sheet that leads into one blue speech bubble, all forming one compact silhouette. No printed text. |
| ai-chatroom | Three gently interlocking rounded sculptural speech bubbles; the central blue bubble has a very simple friendly AI face and the two ivory bubbles represent human participants. No screen, character body or floating decorative marks. |
| rpgmaker-character-forge | One small rounded indigo anvil holding an upright ivory asset token embossed with a simple humanoid silhouette; one blue duplicate token tucked immediately behind. No workshop, hammer, fire or sparks. |
| drama-3 | One upright rounded retro microphone with only two or three short blue rounded waveform ridges on each side, forming one compact cluster. No stage, curtains, masks or papers. |
| fishing-work | One rounded work-application window slab whose lower corner peels back to reveal a tiny blue game controller underneath; one connected sculptural object symbolizing a game hidden as a work tool. No fishing rod, fish, office room or people. |
| pokemon-agent-pets | One original round ivory/slate desktop animal companion with simple blue ear accents, sitting quietly with one small blue status orb just above its head. No meadow, farm, laptop, franchise-specific character or extra creatures. |
| vrm-chat-widget | A simple rounded screen frame with a friendly stylized virtual character bust emerging slightly from its interior, plus one tiny blue sound-wave shape beside the face. Smooth sculptural hair and face; not a photographic person or anime illustration. |
| codex-forge | One sculptural conversation bubble physically joined to a small rounded prototype panel containing two large simple blocks, expressing discussion transformed into a tangible prototype. No anvil, robot, paper storm or complex workflow diagram. |

## 本次風格板的完整實際提示詞

產物：style-board-v1.png。注意：本次請求曾寫每格 3:2，但生成結果是方形研究格；已在規範中明確區分，正式比例以獨立母版為準。

```text
Use case: stylized-concept.
Asset type: one unified art-direction contact sheet for the illustration windows of Rex's portfolio playing-card homepage. This is an illustration style proposal, not a UI mockup or a diagram.
Create a premium 3-column by 2-row contact sheet of six landscape 3:2 illustration studies, consistent in all rendering and camera parameters. Overall canvas landscape 3:2. Thin quiet gutters, no headings, no text, no frames or card UI.
Homepage identity: soft dark neumorphism, charcoal blue surface #252A33, desaturated indigo #343C5C and #46507A, soft periwinkle accent #8AB0FF, ivory #E9EDF3. Its interface has gently raised rounded forms and a large soft light from the upper left, shadows towards lower right. Translate this into understated sculptural bas-relief / matte ceramic miniature illustrations, tactile smooth satin finish, rounded bevels, subtle ambient occlusion, controlled medium contrast. Not glossy toys, no outlines or painterly texture. Objects remain clearly brighter than background, with restrained blue accents.
All six panels share the SAME seamless charcoal-blue studio backdrop, same shallow three-quarter front view from slightly above, same object scale, same upper-left broad diffuse light, same soft grounded lower-right shadow. One central compact sculptural cluster per panel, taking up about 60% of the panel width and 68% of its height, generous negative space, no rooms, no scenery, no floating sparkles. Quiet cohesive limited palette. 80% charcoal/slate/ivory, 18% soft blue, maximum 2% subdued lavender accent.
Panel 1 top left: original friendly chibi designer figurine wearing a blue shark-shaped hoodie, dark simple hair, tiny calm eyes, holding three blank small cards as a single fan. Half-body bust, smooth simplified sculptural facial features, no anime linework. This is Rex's hero-card mascot translated into the same matte sculpture system.
Panel 2 top middle: one upright rounded browser-window slab, purely abstract raised rectangles with no readable glyphs, with two thin overlapping interchangeable blue/ivory surface plates behind it. Symbolizes UI design theme switching. No clothes or shop.
Panel 3 top right: one small rounded desktop robot holding a single folded ivory news sheet whose end becomes a blue speech bubble. Robot, page and bubble form ONE compact silhouette. Symbolizes rewriting news into social posts. No newspaper text.
Panel 4 bottom left: one upright rounded retro microphone with just two small rounded blue waveform ridges on either side, all forming one centered compact cluster. No theatre, masks or curtains.
Panel 5 bottom middle: one small rounded sculptural anvil with a single upright ivory character-token slab on it; slab bears a simple embossed rounded humanoid silhouette. One blue duplicate token tucked behind. Symbolizes forging a reusable character asset set. No fire, tools or workshop scene.
Panel 6 bottom right: one original round tiny animal companion, slate/ivory body, blue ear accents, seated with a single small blue status orb above its head. No franchise-specific character, meadow, farm or laptop.
Make the six studies look like products from ONE collection by ONE sculptor photographed in ONE session, visually quiet and legible at 150x106 pixels. Show enough modeled depth to match a soft neumorphic card frame without busy object detail.
Avoid saturated orange/red/gold/green; avoid chrome, glass, glitter, emissive neon, gradients of multiple hues, forests, room sets, extra props, complex storytelling, text, numbers, logos, watermarks.
```

## 本次正式比例母版的完整實際提示詞

產物：templates-master-v1.png。參考圖：style-board-v1.png。

```text
Use case: stylized-concept.
Create ONE finished 3:2 landscape card illustration, 1536x1024 composition, for the UI theme-switching portfolio project. The attached contact sheet is STYLE REFERENCE ONLY. Match its top-middle browser sculpture: the SAME matte ceramic material, soft desaturated periwinkle and ivory on charcoal blue, rounded edges, subtle ambient occlusion, broad upper-left light, soft shadow to lower right. Do not reproduce the contact sheet or any other subjects.
Subject: one rounded upright browser-window sculptural slab, ivory with dark indigo top bar and three tiny neutral circles, large periwinkle inset rectangle and two simple ivory blocks, two interchangeable blank blue/ivory slabs tucked behind. No text or glyphs. One compact cluster, no extra objects, no room or scenery.
Background: seamless charcoal blue #252A33, slightly lighter near the sculpture, same restrained style as reference; no frame or border. Center horizontally, visual center at 46% image height. Whole cluster must fit within x=25%-75% and y=16%-78% of the image so it survives a 149x106 center-crop card window and bottom namebar overlap. Quiet negative space around all sides; lower 15% only shadow/background. Main shapes legible at thumbnail scale. The cluster has shallow three-quarter view from slightly above, same as reference. Ivory #E9EDF3, soft blue #8AB0FF, indigo #46507A / #343C5C, shading may vary naturally.
Constraints: one single landscape illustration, not a grid; no UI surrounding it, no titles, labels, words, logos, gradients of many colors, sparkles, glowing light effects, shiny plastics, detailed interface content or card frame. Gentle tactile premium soft-neumorphic miniature.
```

