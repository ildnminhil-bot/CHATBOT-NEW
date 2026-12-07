const { SlashCommandBuilder } = require('discord.js');
const { getAIResponse } = require('../../utils/aiProvider');

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder()
    .setName('summarize')
    .setDescription('Tom tat mot doan van ban bang AI')
    .addStringOption((opt) =>
      opt.setName('van-ban').setDescription('Doan van ban can tom tat').setRequired(true),
    ),
  async execute(interaction) {
    const text = interaction.options.getString('van-ban');
    await interaction.deferReply();

    try {
      const reply = await getAIResponse([
        {
          role: 'system',
          content: 'Ban la cong cu tom tat van ban. Tom tat ngan gon, giu lai y chinh, tra loi bang tieng Viet.',
        },
        { role: 'user', content: `Tom tat doan van ban sau:\n\n${text}` },
      ]);
      await interaction.editReply(reply.slice(0, 1900));
    } catch (err) {
      console.error(err);
      await interaction.editReply(`Khong the goi AI: ${err.message}`);
    }
  },
};
