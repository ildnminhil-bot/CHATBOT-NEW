const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const { getAIResponse } = require('../../utils/aiProvider');
const memory = require('../../utils/memoryStore');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('chat')
    .setDescription('Tro chuyen voi AI (co nho ngu canh cuoc hoi thoai cua ban)')
    .addStringOption((opt) =>
      opt.setName('noi-dung').setDescription('Ban muon noi gi voi AI?').setRequired(true),
    ),
  async execute(interaction) {
    const prompt = interaction.options.getString('noi-dung');
    await interaction.deferReply();

    memory.addMessage(interaction.user.id, 'user', prompt);
    const messages = memory.getMessagesForAPI(interaction.user.id);

    try {
      const reply = await getAIResponse(messages);
      memory.addMessage(interaction.user.id, 'assistant', reply);

      // Discord gioi han 2000 ky tu moi tin nhan -> cat nho neu can
      const chunks = reply.match(/[\s\S]{1,1900}/g) || ['(khong co phan hoi)'];
      await interaction.editReply(chunks[0]);
      for (let i = 1; i < chunks.length; i++) {
        await interaction.followUp(chunks[i]);
      }
    } catch (err) {
      console.error(err);
      await interaction.editReply(
        `Khong the goi AI: ${err.message}\nKiem tra lai API key trong file .env (AI_PROVIDER hien tai: xem config).`,
      );
    }
  },
};
