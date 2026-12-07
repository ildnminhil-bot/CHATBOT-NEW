const { SlashCommandBuilder } = require('discord.js');

const QUOTES = [
  'Thanh cong khong phai la chia khoa cua hanh phuc. Hanh phuc moi la chia khoa cua thanh cong.',
  'Cach duy nhat de lam viec tuyet voi la yeu thich nhung gi ban lam.',
  'Doi khi ban phai that bai de biet minh can gi de thanh cong.',
  'Dung so buoc di cham, chi so dung yen mot cho.',
  'Hanh trinh ngan dam bat dau tu mot buoc chan.',
  'Kien thuc la suc manh.',
  'Thoi gian la thu quy gia nhat, vi no khong the lay lai.',
];

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('quote').setDescription('Nhan mot cau noi truyen cam hung ngau nhien'),
  async execute(interaction) {
    const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    await interaction.reply(`📜 "${quote}"`);
  },
};
