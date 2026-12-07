const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder().setName('help').setDescription('Xem danh sach tat ca cac lenh cua bot'),
  async execute(interaction) {
    const commands = interaction.client.commands;
    const categories = { ai: [], moderation: [], utility: [], fun: [] };

    for (const cmd of commands.values()) {
      const folder = cmd.category || 'utility';
      if (categories[folder]) categories[folder].push(`\`/${cmd.data.name}\` - ${cmd.data.description}`);
    }

    const embed = new EmbedBuilder()
      .setTitle('Danh sach lenh')
      .setDescription(`Bot co tong cong **${commands.size}** lenh slash. Go \`/\` de xem goi y.`)
      .addFields(
        { name: 'AI Chatbot', value: categories.ai.join('\n') || 'Khong co', inline: false },
        { name: 'Moderation', value: categories.moderation.join('\n') || 'Khong co', inline: false },
        { name: 'Utility', value: categories.utility.join('\n') || 'Khong co', inline: false },
        { name: 'Giai tri', value: categories.fun.join('\n') || 'Khong co', inline: false },
      )
      .setColor(0x5865f2);

    await interaction.reply({ embeds: [embed] });
  },
};
