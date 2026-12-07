// utils/aiProvider.js
// Lop trung gian goi AI, ho tro 3 nha cung cap: OpenAI, Google Gemini, Groq.
// Chon nha cung cap qua bien AI_PROVIDER trong .env

const config = require('../config');

/**
 * Goi OpenAI Chat Completions API
 * messages: [{ role: 'system'|'user'|'assistant', content: string }]
 */
async function callOpenAI(messages) {
  const { OpenAI } = require('openai');
  if (!config.openaiApiKey) throw new Error('Thieu OPENAI_API_KEY trong .env');
  const openai = new OpenAI({ apiKey: config.openaiApiKey });

  const completion = await openai.chat.completions.create({
    model: config.openaiModel,
    messages,
    temperature: 0.8,
  });
  return completion.choices[0]?.message?.content?.trim() || '(khong co phan hoi)';
}

/**
 * Goi Groq (tuong thich API dang OpenAI) - toc do rat nhanh, nhieu model mien phi
 */
async function callGroq(messages) {
  const fetch = require('node-fetch');
  if (!config.groqApiKey) throw new Error('Thieu GROQ_API_KEY trong .env');

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.groqApiKey}`,
    },
    body: JSON.stringify({
      model: config.groqModel,
      messages,
      temperature: 0.8,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Groq API loi ${res.status}: ${text}`);
  }
  const data = await res.json();
  return data.choices[0]?.message?.content?.trim() || '(khong co phan hoi)';
}

/**
 * Goi Google Gemini API
 */
async function callGemini(messages) {
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  if (!config.geminiApiKey) throw new Error('Thieu GEMINI_API_KEY trong .env');

  const genAI = new GoogleGenerativeAI(config.geminiApiKey);

  // Tach system prompt rieng, con lai chuyen thanh history dang Gemini (role: user/model)
  const systemMsg = messages.find((m) => m.role === 'system');
  const chatMsgs = messages.filter((m) => m.role !== 'system');

  const model = genAI.getGenerativeModel({
    model: config.geminiModel,
    systemInstruction: systemMsg ? systemMsg.content : undefined,
  });

  // Lich su la toan bo tru tin nhan cuoi (tin nhan cuoi gui rieng qua sendMessage)
  const history = chatMsgs.slice(0, -1).map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));
  const lastMessage = chatMsgs[chatMsgs.length - 1];

  const chat = model.startChat({ history });
  const result = await chat.sendMessage(lastMessage.content);
  return result.response.text().trim() || '(khong co phan hoi)';
}

/**
 * Ham chinh: nhan vao mang messages chuan OpenAI-style va tra ve text phan hoi,
 * tu dong dinh tuyen toi provider dang cau hinh trong .env (AI_PROVIDER).
 */
async function getAIResponse(messages) {
  switch (config.aiProvider) {
    case 'openai':
      return callOpenAI(messages);
    case 'groq':
      return callGroq(messages);
    case 'gemini':
    default:
      return callGemini(messages);
  }
}

module.exports = { getAIResponse };
