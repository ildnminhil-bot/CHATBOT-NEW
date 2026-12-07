const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const NUMBER_EMOJIS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

module.exports = {
  cooldown: 5,
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Tao mot cuoc khao sat (poll) bang reaction')
    .addStringOption((opt) => opt.setName('cau-hoi').setDescription('Cau hoi khao sat').setRequired(true))
    .addStringOption((opt) =>
      opt.setName('lua-chon').setDescription('Cac lua chon, cach nhau boi dau | (toi da 10). Bo trong = Yes/No').setRequired(false),
    ),
  async execute(interaction) {
    const question = interaction.options.getString('cau-hoi');
    const raw = interaction.options.getString('lua-chon');
    const options = raw ? raw.split('|').map((s) => s.trim()).filter(Boolean).slice(0, 10) : null;

    const embed = new EmbedBuilder().setTitle('📊 ' + question).setColor(0x5865f2);

    if (options && options.length > 1) {
      embed.setDescription(options.map((o, i) => `${NUMBER_EMOJIS[i]} ${o}`).join('\n'));
      const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
      for (let i = 0; i < options.length; i++) await msg.react(NUMBER_EMOJIS[i]);
    } else {
      const msg = await interaction.reply({ embeds: [embed], fetchReply: true });
      await msg.react('👍');
      await msg.react('👎');
    }
  },
};
