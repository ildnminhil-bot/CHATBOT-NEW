// utils/warningsStore.js
// Luu canh cao (warnings) ra file JSON don gian trong /data de khong mat khi restart bot.

const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '..', 'data', 'warnings.json');

function load() {
  if (!fs.existsSync(dataFile)) return {};
  try {
    return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  } catch {
    return {};
  }
}

function save(data) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function addWarning(guildId, userId, warning) {
  const data = load();
  data[guildId] = data[guildId] || {};
  data[guildId][userId] = data[guildId][userId] || [];
  data[guildId][userId].push(warning);
  save(data);
  return data[guildId][userId].length;
}

function getWarnings(guildId, userId) {
  const data = load();
  return (data[guildId] && data[guildId][userId]) || [];
}

module.exports = { addWarning, getWarnings };
