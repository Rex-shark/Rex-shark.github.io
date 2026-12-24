---
slug: blue-magpie-tts
name: 藍鵲工作台
tagline: 讓 Mac 說台灣華語和台語的語音工作台
status: 已完成
category: AI / TTS / 台語
github: https://github.com/Rex-shark/blue-magpie-tts
demo: null
route: /projects/blue-magpie-tts
component: src/pages/projects/BlueMagpieTts.tsx
---

# 藍鵲工作台

> 本文件為製作靜態介紹頁的權威資料來源。撰寫頁面時請以本檔內容為準，**不得自行編造數據或功能**。
> 標註 `（待補）` 的欄位請保留原樣或在頁面上顯示佔位提示。
>
> 資料取自專案的 `README.md` 與原始碼（`server/studio/`、`server/build_zhuyin_table.py`、`setup.sh`、`frontend/`），2026-12-24，commit `5f49878`。
> 站內路由 `/projects/blue-magpie-tts`，元件 `src/pages/projects/BlueMagpieTts.tsx`。牌桌卡名「台灣藍鵲播音員」。

---

## 一句話說明

在 Mac 上用瀏覽器操作[台灣藍鵲語音合成模型 BlueMagpie-TTS V2](https://github.com/OpenFormosa/BlueMagpie-TTS-v2)，能說台灣華語、台語和中英夾雜。語音全部在自己的電腦上產生，不會上傳。

> **非官方介面**：語音模型由 [OpenFormosa](https://github.com/OpenFormosa) 社群開發，這個專案只負責介面，不包含模型權重。頁面上必須註明。

## 截圖

| 檔案 | 說明 |
|---|---|
| `public/projects/blue-magpie-tts/workbench.webp` | 工作台：稿子的每個字旁邊標著注音，「次」的讀音和字典不同，提醒可以改用字典讀音 |

---

## 能做什麼

| 能力 | 說明 |
|---|---|
| 先看到會怎麼唸 | 華語稿子的每個字旁邊標出模型實際要唸的注音；讀音和字典不同時會提醒，按一下就能改 |
| 點字改唸法 | 點一個字或拖選幾個字，指定讀音、重音、長度和停頓，不用記標記語法 |
| 選擇聲音 | 三種預設聲音（明亮播報、活潑輕快、嚴肅低沉）、隨機聲音，或用一句話描述要的聲音 |
| 複製聲音 | 用 3 到 10 秒的錄音複製聲音；只留下聲音特徵，不保留錄音檔 |
| 台語 | 輸入台語漢字或台羅，可指定十個地方的腔調（臺北、三峽、鹿港、新竹、臺中、臺南、高雄、宜蘭、馬公、金門） |
| 管理成品 | 播放、下載、刪除，或把喜歡的聲音留下來重複使用 |

效能：M5 Max 上選用固定聲音時，產生 4.6 秒的語音約需 0.2 秒；其他機型會比較慢。

---

## 注音怎麼來的（頁面技術重點）

模型內部用 MFA 音素表示讀音，不是注音。要標出「模型實際會唸的音」，得把音素還原回來：

1. **引擎斷詞、給音素**：呼叫引擎自己的文字前端，取得每個詞的音素；使用者已指定讀音的字會像合成時一樣切開
2. **查對照表**：安裝時用字典裡「只有一種讀音」的單字投票，反推每組音素是哪個音節，產生 `zhuyin_table.json`
3. **切回每個字**：把一個詞的音素切成和字數一樣多的音節，優先選字典裡有的讀音；切不出來就不標，寧可不標也不標錯
4. **和字典比對**：引擎對單字詞常選錯（例如「一次」的「次」唸成 ㄗ），讀音不在字典裡就提醒。只比音節、不比聲調，避免把變調當成錯

---

## 架構

```
瀏覽器 (:28741) ──▶ FastAPI (:28742) ──▶ BlueMagpie-TTS V2 引擎 ──▶ PyTorch／MLX
```

## 關鍵設計決策（用於頁面「設計亮點」）

| 決策 | 原因 |
|------|------|
| 所有引擎工作排進同一條執行緒 | PyTorch、MLX 和文字前端都不能跨執行緒共用 |
| 預設聲音用固定種子產生一次 | 之後每次都是同一個人；這一步也順便暖機 |
| 沒有浮水印就不輸出 | 引擎回傳沒帶浮水印時直接報錯，不產生檔案 |
| 複製聲音必須勾選同意 | 沒確認是自己的聲音或已取得本人同意，後端直接拒絕；錄音放暫存資料夾，用完就刪 |
| 引擎的例外翻成看得懂的說明 | 例如「有英文單字不會唸」「台羅拼音讀不懂，請檢查拼法和聲調」，告訴使用者怎麼改 |
| 安裝腳本可以重複執行 | 完成的步驟會略過；官方程式鎖定測試過的 commit，環境和模型都裝在專案資料夾裡 |

---

## 技術棧

| 分層 | 技術 |
|------|------|
| 模型 | BlueMagpie-TTS V2（語音合成）、Barbet 1B（文字編碼器），皆由 OpenFormosa 開發 |
| 推理 | MLX、PyTorch（MPS） |
| 後端 | Python 3.12、FastAPI、uvicorn、ffmpeg |
| 前端 | React 19、Vite 8、純 CSS、霞鶩文楷 TC |
| 測試 | pytest、node:test |
| 授權 | 程式碼 Apache License 2.0；模型與其他元件各自適用自己的授權 |

配色取自台灣藍鵲：尾羽白、頭黑、翅膀藍、嘴喙紅、眼睛黃。

---

## 快速開始

需要 Apple 晶片的 Mac（M1 以後）、約 10 GB 硬碟空間（模型約 5 GB）、Homebrew、Hugging Face 帳號（申請下載模型，自動核准）。

| 步驟 | 指令 |
|------|------|
| 安裝工具 | `brew install git node ffmpeg` |
| 安裝 conda | `brew install --cask miniforge` |
| 下載專案 | `git clone https://github.com/Rex-shark/blue-magpie-tts.git` |
| 安裝（可重複執行） | `cd blue-magpie-tts && bash setup.sh` |
| 啟動 | `bash start.sh` |

---

## 使用聲音的規矩

- 只複製自己的聲音，或已取得本人明確同意的聲音
- 不要用來冒充他人或機構，也不要用於詐騙或身分驗證
- 公開發布時，標示為 AI 合成
- 使用前先閱讀 OpenFormosa 的[可接受使用政策](https://openformosa.com/acceptable-use/)

## 已知限制

> 依 2026-11-18 的指示，showcase 頁不顯示本節（僅保留於 spec 作紀錄）。

- 台語稿子不會標出讀音，只能自己指定台羅
- 台語請用台語漢字或台羅書寫；直接輸入華語句子可以唸，但不道地
- 讀音提醒只比對音節，不比對聲調，所以聲調唸錯時不會提醒
- 輸出是 16 kHz 單聲道 WAV
- 不支援 Windows、Linux 和 Intel Mac

---

## 授權與來源

| 元件 | 用途 | 授權 |
|---|---|---|
| [BlueMagpie-TTS V2](https://github.com/OpenFormosa/BlueMagpie-TTS-v2) | 語音合成引擎與模型 | Apache 2.0 |
| [Barbet 1B](https://huggingface.co/OpenFormosa/barbet-1b-structured-sft) | 文字編碼器 | Apache 2.0 |
| [Montreal Forced Aligner](https://montreal-forced-aligner.readthedocs.io) 華語字典 | 詞語讀音，也用來產生注音對照表 | CC BY 4.0 |
| [MLX](https://github.com/ml-explore/mlx) | Apple 晶片加速 | MIT |
| [霞鶩文楷 TC](https://github.com/lxgw/LxgwWenkaiTC) | 稿面字型 | OFL 1.1 |

---

## 卡片重點（首頁牌桌的簡易介紹）

> 點首頁場上的卡時顯示的 3 個亮點與代表截圖。程式端在 `src/pages/home/content/briefs.ts`，改內容時兩邊一起改。一句話說明直接用 `profile.ts` 的 desc，不寫在這裡。

- 每個字先標出模型要唸的注音，唸錯按一下就能改
- 台語可寫漢字或台羅，還能指定十個地方的腔調
- 3 到 10 秒錄音就能複製聲音，不保留錄音檔

代表截圖：`public/projects/blue-magpie-tts/workbench.webp`（工作台：每個字旁邊標著注音，「次」的讀音可改用字典讀音）
