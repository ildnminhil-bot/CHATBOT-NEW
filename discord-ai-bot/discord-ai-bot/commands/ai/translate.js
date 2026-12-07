const { SlashCommandBuilder } = require('discord.js');
const { getAIResponse } = require('../../utils/aiProvider');

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder()
    .setName('translate')
    .setDescription('Dich van ban sang ngon ngu khac bang AI')
    .addStringOption((opt) =>
      opt.setName('van-ban').setDescription('Van ban can dich').setRequired(true),
    )
    .addStringOption((opt) =>
      opt
        .setName('ngon-ngu')
        .setDescription('Ngon ngu dich toi, vi du: tieng Anh, Japanese, Korean...')
        .setRequired(true),
    ),
  async execute(interaction) {
    const text = interaction.options.getString('van-ban');
    const lang = interaction.options.getString('ngon-ngu');
    await interaction.deferReply();

    try {
      const reply = await getAIResponse([
        {
          role: 'system',
          content:
            'Ban la cong cu dich thuat chuyen nghiep. Chi tra ve ban dich, khong giai thich them.',
        },
        { role: 'user', content: `Dich doan van ban sau sang ${lang}:\n\n${text}` },
      ]);
      await interaction.editReply(`**Ban dich (${lang}):**\n${reply.slice(0, 1800)}`);
    } catch (err) {
      console.error(err);
      await interaction.editReply(`Khong the goi AI: ${err.message}`);
    }
  },
};
