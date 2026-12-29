# Rex 個人資訊

> 個人網站內容的權威資料來源。建立風格頁面、撰寫文案、調整自介時請以此檔為準。
> 此文件持續補全中，未確認的欄位以 `（待補）` 標註，避免 Claude 自行編造。

---

## 基本資料

- **名字**：Rex
- **GitHub**：[Rex-shark](https://github.com/Rex-shark)
- **Email**：rexrex10050@gmail.com
- **頭像路徑**：`/me.webp`（512×512；原圖 `/me.png` 保留，不在頁面上載入）
- **正式大頭照**：`/photo.webp`（512×512，只用在自介頁 `/about`）
- **所在地**：Taiwan

---

## 身份 / 職位

- Java 全端工程師
- AI 應用工程師
- 系統分析師

**一句話介紹**（自介頁開場，Rex 2026-12-23 選定）：系統分析 × 全端開發 × AI 應用

**自介**（與正式首頁 Hero 一致）：

> 從後端核心架構到前端使用者體驗，為複雜需求提供優雅的系統解決方案。
> 目前專注於 Agentic Engineering，探索 AI Agent 在軟體工程中的無限可能。

**年資**：7 年

**待過的產業**：軟體與數位行銷產業

**接下來想做的事**：親身參與這個偉大的 AI 時代

**學歷**（期間待補）

| 學校 | 科系 |
|---|---|
| 東海大學 | 資訊工程系 碩士、學士 |
| 明道中學 | 資訊技術學程 |

> 2026-12-23 確認：網站與 repo 先**不放**工作經歷。

> 不使用技能熟練度百分比 / 等級自評；不顯示 GitHub stars、followers 等數字。

---

## 技術能力

### 後端
- Java
- Spring Boot
- Spring Security
- JPA / Hibernate

### 前端
- React
- TypeScript
- Tailwind CSS

### 資料庫 / DevOps
- PostgreSQL
- Redis
- Docker
- GitHub Actions

### AI / LLM
- Spring AI
- Ollama（本地 LLM）
- Gemini API
- Function Calling
- RAG
- Embedding / 向量資料庫
- Prompt Engineering
- AI Agent
- MCP
- Claude Code（Skills / Subagent / Hooks）
- Codex
- ComfyUI

### 系統設計
- 系統分析
- UML
- ERD

---

## 專案

精選專案共 10 個（9 個公開、1 個私人），詳細介紹見 [spec/projects/](projects/)。頁面上的專案卡以此表為準。

| 專案 | 一句描述 | tags | Repo | 站內路由 |
|---|---|---|---|---|
| 個人網站 | 個人網站（即本站）：首頁是可以玩的撲克牌桌，另收錄 23 種設計風格實驗。 | React / TypeScript / Tailwind CSS | [Rex-shark.github.io](https://github.com/Rex-shark/Rex-shark.github.io) | `/gallery` |
| ThreadsBot | 本地 LLM 自動爬新聞、改寫成 Threads 貼文。Spring Boot 3 + Spring AI + Ollama，零 API 成本。 | Java / Spring AI / Ollama | [ThreadsBot](https://github.com/Rex-shark/ThreadsBot) | `/projects/threads-bot` |
| lumi-chat-room | 真人與 AI 夥伴 Lumi 同房即時聊天，她自己判斷要不要開口，會附上情緒圖、跟著劇情換場景，也能把話唸出來。預設用本機模型，對話關房就刪除。Spring Boot 4 + Spring AI 2 + WebSocket/STOMP。 | Spring AI / WebSocket / React 19 | [lumi-chat-room-public](https://github.com/Rex-shark/lumi-chat-room-public) | `/projects/lumi-chat-room` |
| RPG Maker Character Forge | 一張行走圖生出整套 RPG Maker 角色素材（立繪 / 16 表情 face / 敵人戰鬥圖）。 | Python / ComfyUI / Codex Agent | [rpgmaker-character-forge](https://github.com/Rex-shark/rpgmaker-character-forge) | `/projects/rpgmaker-character-forge` |
| Drama 3 TTS 工作台 | 在 Apple Silicon Mac 上離線操作 Fish Audio Drama 3 語音模型：多角色劇本、聲音複製、表演標籤、串流播放。 | Python / FastAPI / MLX | [drama-3](https://github.com/Rex-shark/drama-3) | `/projects/drama-3` |
| fishing-work | 偽裝成 VS Code、簡報、Meet、Excel 的區網遊戲平台；繪圖比賽由本機 AI 當評審（Clef 看圖打分、gemma4 寫評語）。 | Ollama / Vision AI / Socket.IO | [fishing-work](https://github.com/Rex-shark/fishing-work) | `/projects/fishing-work` |
| 寶可夢牧場 Agent | 讓 AI agent 的工作狀態看得見的 3D 桌寵：每個 Claude Code／Codex session 認養一隻寶可夢，用泡泡顏色與音效提醒。 | Claude Code Hooks / Electron / three.js | [pokemon-agent-pets](https://github.com/Rex-shark/pokemon-agent-pets) | `/projects/pokemon-agent-pets` |
| VRM Chat Widget | 會聊天、會說話、有表情的 3D 虛擬角色：本機 Ollama 對話、TTS 語音回話與對嘴、whisper.cpp 語音輸入，依情緒換表情；有全畫面舞台版與可嵌入網頁的泡泡版。 | three-vrm / Ollama / TTS / STT | [vrm-chat-widget](https://github.com/Rex-shark/vrm-chat-widget) | `/projects/vrm-chat-widget` |
| 藍鵲工作台 | 讓 Mac 說台灣華語和台語的語音工作台：每個字先標出模型要唸的注音，點字就能改讀音、重音與停頓，也能用一句話描述聲音或複製聲音。語音在本機產生，不會上傳；模型為 OpenFormosa 的 BlueMagpie-TTS V2。 | 台語 TTS / MLX / FastAPI | [blue-magpie-tts](https://github.com/Rex-shark/blue-magpie-tts) | `/projects/blue-magpie-tts` |
| codex-forge | 把 AI 技術顧問接進需求討論群聊：擁有者 @小助手Lumi，Codex CLI 讀完整段討論與附件，回覆流程圖與可點的 HTML 原型；另有 Claude Code 驅動的 Live2D 貓。 | Spring Boot 4 / Codex CLI / Claude Code | 私人專案（不公開，不放連結） | `/projects/codex-forge` |

---

## 文章 / 分享

（待補：技術分享、學習筆記、工作心得的方向與題材偏好）

---

## 聯絡偏好

（待補：合作意願、可接案類型、回覆速度等）

> 2026-09 確認：頁面上**不放**「Open to Work / 可接案」與任何回覆時效承諾。
