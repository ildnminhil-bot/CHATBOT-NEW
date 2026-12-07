const { SlashCommandBuilder } = require('discord.js');

const ANSWERS = [
  'Chac chan la co.', 'Khong nghi vay.', 'Co the lam.', 'Hoi lai sau nhe.',
  'Toi khong chac.', 'Chac chan roi!', 'Dung vay do.', 'Khong, tuyet doi khong.',
  'Moi dau hieu deu noi co.', 'Dung trong mong dieu do.', 'Kha nang cao la co.',
];

module.exports = {
  cooldown: 2,
  data: new SlashCommandBuilder()
    .setName('8ball')
    .setDescription('Hoi qua cau ma thuat 8ball')
    .addStringOption((opt) => opt.setName('cau-hoi').setDescription('Cau hoi cua ban').setRequired(true)),
  async execute(interaction) {
    const question = interaction.options.getString('cau-hoi');
    const answer = ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
    await interaction.reply(`🎱 **Cau hoi:** ${question}\n**Tra loi:** ${answer}`);
  },
};
