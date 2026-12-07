require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID || null,

  aiProvider: (process.env.AI_PROVIDER || 'gemini').toLowerCase(),
  openaiApiKey: process.env.OPENAI_API_KEY,
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiModel: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
  groqApiKey: process.env.GROQ_API_KEY,
  groqModel: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',

  historyLimit: parseInt(process.env.AI_HISTORY_LIMIT || '20', 10),
  systemPrompt: process.env.AI_SYSTEM_PROMPT ||
    'Ban la mot tro ly AI than thien, tra loi bang tieng Viet tru khi duoc yeu cau khac, ngan gon va huu ich.',
};
