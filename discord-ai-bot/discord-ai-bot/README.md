# Discord AI Bot

Bot Discord đa năng: trò chuyện với AI (giống ChatGPT/Gemini) ngay trong server, kèm theo rất nhiều lệnh tiện ích, kiểm duyệt (moderation) và giải trí. Tổng cộng **37 lệnh slash** chia làm 4 nhóm.

## Tính năng

### 🤖 AI Chatbot (5 lệnh)
- `/chat` — trò chuyện với AI, có nhớ ngữ cảnh hội thoại riêng cho từng người dùng
- `/reset` — xóa lịch sử hội thoại, bắt đầu lại
- `/persona` — đặt tính cách/vai trò cho AI (vd: "bạn là gia sư Toán")
- `/summarize` — tóm tắt văn bản bằng AI
- `/translate` — dịch văn bản sang ngôn ngữ khác

Hỗ trợ 3 nhà cung cấp AI, chọn 1 trong file `.env` (biến `AI_PROVIDER`):
- `gemini` — Google Gemini (có gói miễn phí, khuyên dùng để bắt đầu)
- `openai` — OpenAI (ChatGPT API)
- `groq` — Groq (rất nhanh, nhiều model mã nguồn mở miễn phí)

### 🛡️ Moderation (11 lệnh)
`/kick` `/ban` `/unban` `/timeout` `/untimeout` `/clear` `/warn` `/warnings` `/slowmode` `/lock` `/unlock`

### 🛠️ Utility (13 lệnh)
`/ping` `/userinfo` `/serverinfo` `/avatar` `/invite` `/uptime` `/stats` `/help` `/poll` `/remind` `/afk` `/say` `/embed`

### 🎉 Giải trí (8 lệnh)
`/8ball` `/dice` `/coinflip` `/rps` `/ship` `/quote` `/meme` `/joke`

---

## Cài đặt

### 1. Yêu cầu
- [Node.js](https://nodejs.org/) bản 18 trở lên
- Một tài khoản Discord Developer: https://discord.com/developers/applications

### 2. Tạo Discord Bot
1. Vào https://discord.com/developers/applications → **New Application**
2. Vào tab **Bot** → **Reset Token** → copy token (đây là `DISCORD_TOKEN`)
3. Trong tab **Bot**, bật các mục sau trong **Privileged Gateway Intents**:
   - `SERVER MEMBERS INTENT`
   - `MESSAGE CONTENT INTENT`
4. Vào tab **OAuth2 → General**, copy **Application ID** (đây là `CLIENT_ID`)
5. Vào tab **OAuth2 → URL Generator**, chọn scope `bot` và `applications.commands`,
   chọn quyền `Administrator` (hoặc tùy chỉnh), mở link được tạo để mời bot vào server của bạn

### 3. Lấy API key cho AI (chọn 1 cái)
- **Gemini (miễn phí, dễ nhất):** https://aistudio.google.com/app/apikey
- **Groq (miễn phí, rất nhanh):** https://console.groq.com/keys
- **OpenAI (trả phí):** https://platform.openai.com/api-keys

### 4. Cấu hình
```bash
cp .env.example .env
```
Mở file `.env` và điền:
- `DISCORD_TOKEN` — token bot ở bước 2
- `CLIENT_ID` — Application ID ở bước 2
- `GUILD_ID` — (khuyên dùng khi test) ID server Discord của bạn, để lệnh cập nhật ngay lập tức. Để trống nếu muốn đăng ký lệnh toàn cục (mất ~1 giờ để hiện ra nhưng dùng được ở mọi server)
- `AI_PROVIDER` — `gemini`, `openai` hoặc `groq`
- API key tương ứng với provider đã chọn

### 5. Cài thư viện
```bash
npm install
```

### 6. Đăng ký lệnh slash lên Discord
```bash
npm run deploy
```
Chạy lại lệnh này mỗi khi bạn thêm/sửa lệnh mới.

### 7. Khởi động bot
```bash
npm start
```
Thấy dòng `Da dang nhap thanh cong: TenBot#0000` nghĩa là bot đã online. Vào Discord gõ `/` để xem danh sách lệnh.

---

## Cấu trúc thư mục

```
discord-ai-bot/
├── index.js                 # Điểm khởi động bot
├── deploy-commands.js        # Script đăng ký lệnh slash lên Discord
├── config.js                  # Đọc cấu hình từ .env
├── commands/
│   ├── ai/                    # /chat /reset /persona /summarize /translate
│   ├── moderation/             # /kick /ban /timeout /clear ...
│   ├── utility/                 # /ping /userinfo /help /poll ...
│   └── fun/                      # /8ball /dice /meme /joke ...
├── events/
│   ├── ready.js                 # Khi bot online
│   ├── interactionCreate.js      # Xử lý khi người dùng gõ lệnh slash
│   └── messageCreate.js           # Xử lý tính năng AFK
├── utils/
│   ├── aiProvider.js              # Gọi API OpenAI/Gemini/Groq
│   ├── memoryStore.js              # Lưu lịch sử hội thoại AI (RAM)
│   └── warningsStore.js             # Lưu lịch sử cảnh cáo (file JSON)
└── data/warnings.json                # Dữ liệu cảnh cáo (tự tạo khi chạy)
```

## Thêm lệnh mới
1. Tạo file mới trong thư mục `commands/<nhom>/` phù hợp (vd `commands/fun/ten-lenh.js`)
2. Theo khuôn mẫu các file có sẵn: export `{ data: SlashCommandBuilder..., execute(interaction) {...} }`
3. Chạy lại `npm run deploy` rồi khởi động lại bot

## Lưu ý
- Bộ nhớ hội thoại AI (`/chat`) hiện lưu trong RAM — sẽ mất khi restart bot. Nếu cần lưu lâu dài, có thể thay `utils/memoryStore.js` bằng một file JSON hoặc database.
- Dữ liệu cảnh cáo (`/warn`) đã được lưu ra file `data/warnings.json` nên không mất khi restart.
- Để chạy bot 24/7, bạn cần host nó trên một VPS, Railway, Render hoặc dịch vụ tương tự (môi trường này chỉ chạy tạm trong phiên làm việc).

---

## Đưa code lên GitHub

Thư mục này đã được khởi tạo sẵn là một git repo (có `.git/`), với `.gitignore` loại trừ `node_modules/` và `.env` (để không bao giờ lộ token/API key). Các bước:

1. Vào https://github.com/new, tạo một repo mới (đặt tên tùy ý, vd `discord-ai-bot`), **không** tick "Add a README" (vì repo đã có sẵn).
2. Copy URL repo vừa tạo (dạng `https://github.com/ten-ban/discord-ai-bot.git`).
3. Trong thư mục project (sau khi giải nén file zip), chạy:
   ```bash
   git remote add origin https://github.com/ten-ban/discord-ai-bot.git
   git branch -M main
   git push -u origin main
   ```
4. Nếu được hỏi đăng nhập, dùng [Personal Access Token](https://github.com/settings/tokens) của GitHub thay cho mật khẩu.

⚠️ File `.env` chứa token/API key **không** được commit lên GitHub (đã bị `.gitignore` chặn) — đây là điều bắt buộc để tránh lộ thông tin. Khi deploy, bạn sẽ nhập lại các biến này trực tiếp trên Railway (xem bên dưới).

## Deploy lên Railway

1. Vào https://railway.app, đăng nhập bằng tài khoản GitHub.
2. **New Project** → **Deploy from GitHub repo** → chọn repo `discord-ai-bot` bạn vừa push.
3. Railway sẽ tự nhận diện đây là project Node.js (qua `package.json`) và dùng cấu hình có sẵn trong `railway.json` (file này đã chỉ định build bằng Nixpacks và chạy `npm start`).
4. Vào tab **Variables** của service, thêm toàn bộ các biến môi trường giống như trong `.env.example`:
   - `DISCORD_TOKEN`, `CLIENT_ID`, `GUILD_ID` (có thể để trống)
   - `AI_PROVIDER` và API key tương ứng (`GEMINI_API_KEY` / `OPENAI_API_KEY` / `GROQ_API_KEY`)
   - `AI_HISTORY_LIMIT`, `AI_SYSTEM_PROMPT` (tùy chọn)
5. Railway sẽ tự build và chạy. Lệnh `npm start` đã được cấu hình để **tự động đăng ký slash command** (`deploy-commands.js`) trước khi khởi động bot (`index.js`) — nên bạn không cần SSH vào để chạy `npm run deploy` thủ công.
6. Xem log trong tab **Deployments** để xác nhận dòng `Da dang nhap thanh cong: TenBot#0000`.
7. Mỗi lần bạn push code mới lên nhánh `main` trên GitHub, Railway sẽ tự động build & deploy lại (auto-deploy mặc định đã bật).

**Lưu ý:** gói miễn phí của Railway có giới hạn giờ chạy/tháng; nếu cần bot online 24/7 lâu dài không gián đoạn, bạn có thể cần nâng cấp gói trả phí (Hobby plan) của Railway.
