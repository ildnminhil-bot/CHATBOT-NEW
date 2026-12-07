// utils/memoryStore.js
// Bo nho hoi thoai don gian luu trong RAM, key theo userId.
// Moi nguoi dung co lich su chat + persona (system prompt) rieng.

const config = require('../config');

/** Map<userId, { persona: string, history: Array<{role, content}> }> */
const store = new Map();

function getUserData(userId) {
  if (!store.has(userId)) {
    store.set(userId, { persona: config.systemPrompt, history: [] });
  }
  return store.get(userId);
}

function addMessage(userId, role, content) {
  const data = getUserData(userId);
  data.history.push({ role, content });
  // Gioi han do dai lich su de khong vuot qua context cua model
  const maxLen = config.historyLimit;
  if (data.history.length > maxLen) {
    data.history = data.history.slice(data.history.length - maxLen);
  }
}

function getMessagesForAPI(userId) {
  const data = getUserData(userId);
  return [{ role: 'system', content: data.persona }, ...data.history];
}

function resetHistory(userId) {
  const data = getUserData(userId);
  data.history = [];
}

function setPersona(userId, persona) {
  const data = getUserData(userId);
  data.persona = persona;
}

function getPersona(userId) {
  return getUserData(userId).persona;
}

module.exports = {
  addMessage,
  getMessagesForAPI,
  resetHistory,
  setPersona,
  getPersona,
};
